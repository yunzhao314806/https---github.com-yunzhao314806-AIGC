from sqlalchemy.orm import Session
from uuid import uuid4

from app.models.ability import AbilityNode, SkillType
from app.schemas.ability import AbilityNodeCreate, AbilityNodeUpdate


def get_ability_nodes_by_user(db: Session, user_id: str) -> list[AbilityNode]:
    return db.query(AbilityNode).filter(AbilityNode.user_id == user_id).all()


def get_ability_node_by_id(db: Session, node_id: str) -> AbilityNode | None:
    return db.query(AbilityNode).filter(AbilityNode.id == node_id).first()


def create_ability_node(db: Session, user_id: str, node: AbilityNodeCreate) -> AbilityNode:
    db_node = AbilityNode(
        id=str(uuid4()),
        user_id=user_id,
        skill_name=node.skill_name,
        skill_type=node.skill_type,
        proficiency=node.proficiency,
        weight=node.weight,
        transferable="true" if node.transferable else "false",
        parent_id=node.parent_id
    )
    db.add(db_node)
    db.commit()
    db.refresh(db_node)
    return db_node


def update_ability_node(db: Session, db_node: AbilityNode, node_update: AbilityNodeUpdate) -> AbilityNode:
    if node_update.proficiency is not None:
        db_node.proficiency = node_update.proficiency
    if node_update.weight is not None:
        db_node.weight = node_update.weight
    if node_update.transferable is not None:
        db_node.transferable = "true" if node_update.transferable else "false"
    db.commit()
    db.refresh(db_node)
    return db_node


def delete_ability_node(db: Session, db_node: AbilityNode) -> None:
    db.delete(db_node)
    db.commit()


INDUSTRY_TEMPLATES = {
    "互联网/科技": {
        "professional_skills": ["Java", "Python", "React", "Spring", "MySQL", "Redis", "Docker", "Kubernetes"],
        "general_skills": ["需求分析", "系统设计", "代码审查", "技术文档撰写"],
        "soft_skills": ["创新思维", "快速学习", "团队协作", "抗压能力"]
    },
    "金融/投资": {
        "professional_skills": ["金融建模", "财务分析", "风控系统", "量化交易", "Excel高级应用", "SAS/R"],
        "general_skills": ["数据分析", "报告撰写", "合规审查", "客户沟通"],
        "soft_skills": ["风险意识", "保密意识", "逻辑思维", "细节把控"]
    },
    "制造/工业": {
        "professional_skills": ["CAD/CAM", "PLC编程", "质量管理", "供应链管理", "精益生产", "ERP系统"],
        "general_skills": ["工艺设计", "成本控制", "设备维护", "项目管理"],
        "soft_skills": ["安全意识", "执行力", "严谨细致", "持续改进"]
    },
    "医疗/健康": {
        "professional_skills": ["医学影像分析", "电子病历系统", "医疗数据挖掘", "HIS/LIS系统", "HL7标准"],
        "general_skills": ["临床数据分析", "医疗流程优化", "合规管理", "跨部门协作"],
        "soft_skills": ["同理心", "责任心", "保密意识", "应急处理"]
    },
    "教育/培训": {
        "professional_skills": ["课程设计", "教学评估", "学习管理系统(LMS)", "在线教育平台", "教育数据分析"],
        "general_skills": ["教学设计", "课堂管理", "学生评估", "家长沟通"],
        "soft_skills": ["耐心", "表达能力", "创新教学", "因材施教"]
    },
    "零售/消费": {
        "professional_skills": ["POS系统", "库存管理", "CRM系统", "电商平台运营", "数据分析", "供应链优化"],
        "general_skills": ["销售数据分析", "客户服务", "促销策划", "门店管理"],
        "soft_skills": ["服务意识", "沟通能力", "数据分析", "客户导向"]
    }
}


def get_industry_templates() -> dict:
    return INDUSTRY_TEMPLATES


def create_ability_nodes_from_template(db: Session, user_id: str, industry: str) -> list[AbilityNode]:
    template = INDUSTRY_TEMPLATES.get(industry)
    if not template:
        return []
    
    nodes = []
    for skill_type, skills in [
        (SkillType.PROFESSIONAL, template["professional_skills"]),
        (SkillType.GENERAL, template["general_skills"]),
        (SkillType.SOFT, template["soft_skills"])
    ]:
        for skill_name in skills:
            node = AbilityNodeCreate(
                skill_name=skill_name,
                skill_type=skill_type,
                proficiency=0,
                weight=1.0,
                transferable=False
            )
            db_node = create_ability_node(db, user_id, node)
            nodes.append(db_node)
    
    return nodes