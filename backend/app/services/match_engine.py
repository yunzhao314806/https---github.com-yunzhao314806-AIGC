from sqlalchemy.orm import Session
from uuid import uuid4

from app.crud.ability import get_ability_nodes_by_user
from app.crud.job import get_all_jobs, get_job_by_id
from app.models.job import Job
from app.models.match import MatchResult


class MatchEngine:
    def __init__(self, db: Session):
        self.db = db

    def calculate_structured_score(self, user_abilities: list, job_requirements: dict) -> int:
        if not user_abilities or not job_requirements:
            return 0

        required_skills = job_requirements.get("skills", [])
        score = 0
        matched_count = 0

        for skill in required_skills:
            for ability in user_abilities:
                if ability.skill_name == skill or skill.lower() in ability.skill_name.lower():
                    score += ability.proficiency * ability.weight
                    matched_count += 1
                    break

        if matched_count > 0:
            avg_score = score / matched_count
            return min(100, round(avg_score))
        return 0

    def calculate_rule_score(self, user_info: dict, job: Job) -> int:
        score = 100

        if job.location and user_info.get("location"):
            if job.location not in user_info["location"]:
                score -= 20

        if job.salary_min and user_info.get("salary_expectation"):
            if user_info["salary_expectation"] > job.salary_max:
                score -= 15

        return max(0, score)

    def calculate_education_penalty(self, user_education: str, job_requirement: str) -> float:
        education_levels = ["高中", "专科", "本科", "硕士", "博士"]
        
        user_level = education_levels.index(user_education) if user_education in education_levels else -1
        job_level = education_levels.index(job_requirement) if job_requirement in education_levels else -1

        if user_level >= job_level:
            return 0.0

        penalty = (job_level - user_level) * 0.1
        return min(0.3, penalty)

    def generate_match_report(self, user_abilities: list, job: Job) -> dict:
        highlights = []
        gaps = []
        suggestions = []

        required_skills = job.requirements.get("skills", [])
        user_skill_names = [a.skill_name for a in user_abilities]

        for skill in required_skills:
            if skill in user_skill_names:
                ability = next(a for a in user_abilities if a.skill_name == skill)
                if ability.proficiency >= 80:
                    highlights.append(f"{skill}能力优秀（{ability.proficiency}%）")
                elif ability.proficiency >= 60:
                    highlights.append(f"{skill}能力良好（{ability.proficiency}%）")
            else:
                gaps.append(f"缺少{skill}技能")
                suggestions.append(f"建议学习{skill}技能")

        return {
            "highlights": highlights,
            "gaps": gaps,
            "suggestions": suggestions
        }

    def match_job(self, user_id: str, user_info: dict, job: Job) -> MatchResult:
        user_abilities = get_ability_nodes_by_user(self.db, user_id)

        structured_score = self.calculate_structured_score(user_abilities, job.requirements)
        rule_score = self.calculate_rule_score(user_info, job)
        education_penalty = self.calculate_education_penalty(
            user_info.get("education", ""), 
            job.education_requirement
        )

        match_report = self.generate_match_report(user_abilities, job)

        match_score = round(
            structured_score * 0.7 + 
            rule_score * 0.3 - 
            education_penalty * 100
        )
        match_score = max(0, min(100, match_score))

        db_match = MatchResult(
            id=uuid4(),
            user_id=user_id,
            job_id=job.id,
            match_score=match_score,
            structured_score=structured_score,
            rule_score=rule_score,
            education_penalty=education_penalty,
            highlights=match_report["highlights"],
            gaps=match_report["gaps"],
            suggestions=match_report["suggestions"]
        )

        self.db.add(db_match)
        self.db.commit()
        self.db.refresh(db_match)

        return db_match

    def match_all_jobs(self, user_id: str, user_info: dict) -> list[MatchResult]:
        jobs = get_all_jobs(self.db)
        results = []

        for job in jobs:
            result = self.match_job(user_id, user_info, job)
            results.append(result)

        results.sort(key=lambda x: x.match_score, reverse=True)
        return results

    def get_match_report(self, user_id: str, job_id: str) -> MatchResult | None:
        return self.db.query(MatchResult).filter(
            MatchResult.user_id == user_id,
            MatchResult.job_id == job_id
        ).first()