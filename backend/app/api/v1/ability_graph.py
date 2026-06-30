from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID

from app.api.dependencies import get_current_job_seeker
from app.core.database import get_db
from app.crud.ability import (
    create_ability_node, create_ability_nodes_from_template,
    get_ability_nodes_by_user, get_ability_node_by_id, get_industry_templates,
    update_ability_node, delete_ability_node
)
from app.models.user import User
from app.schemas.ability import (
    AbilityNodeCreate, AbilityNodeResponse, AbilityNodeUpdate,
    IndustryTemplateResponse
)

router = APIRouter(prefix="/api/v1/ability-graph", tags=["ability-graph"])


@router.get("/{user_id}", response_model=list[AbilityNodeResponse])
def get_ability_graph(
    user_id: str,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    if str(current_user.id) != user_id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view this ability graph"
        )
    
    nodes = get_ability_nodes_by_user(db, user_id)
    return nodes


@router.post("/{user_id}", response_model=AbilityNodeResponse, status_code=status.HTTP_201_CREATED)
def create_ability_node_api(
    user_id: str,
    node: AbilityNodeCreate,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    if str(current_user.id) != user_id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to create ability node"
        )
    
    new_node = create_ability_node(db, user_id, node)
    return new_node


@router.patch("/{user_id}/{node_id}", response_model=AbilityNodeResponse)
def update_ability_node_api(
    user_id: str,
    node_id: str,
    node_update: AbilityNodeUpdate,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    if str(current_user.id) != user_id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update ability node"
        )
    
    db_node = get_ability_node_by_id(db, node_id)
    if not db_node:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ability node not found"
        )
    
    updated_node = update_ability_node(db, db_node, node_update)
    return updated_node


@router.delete("/{user_id}/{node_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_ability_node_api(
    user_id: str,
    node_id: str,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    if str(current_user.id) != user_id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete ability node"
        )
    
    db_node = get_ability_node_by_id(db, node_id)
    if not db_node:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ability node not found"
        )
    
    delete_ability_node(db, db_node)


@router.get("/industry-templates", response_model=list[IndustryTemplateResponse])
def get_industry_templates_api():
    templates = get_industry_templates()
    response = []
    for name, template in templates.items():
        response.append(IndustryTemplateResponse(
            name=name,
            professional_skills=template["professional_skills"],
            general_skills=template["general_skills"],
            soft_skills=template["soft_skills"]
        ))
    return response


@router.put("/{user_id}/industry")
def switch_industry_template(
    user_id: str,
    industry: str,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    if str(current_user.id) != user_id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to switch industry template"
        )
    
    existing_nodes = get_ability_nodes_by_user(db, user_id)
    for node in existing_nodes:
        delete_ability_node(db, node)
    
    new_nodes = create_ability_nodes_from_template(db, user_id, industry)
    
    return {
        "success": True,
        "message": f"Successfully switched to {industry} template",
        "count": len(new_nodes)
    }