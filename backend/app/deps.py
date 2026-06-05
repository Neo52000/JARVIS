from fastapi import Request
from app.agents.base import AgentContext
from app.config import settings
import logging


def get_agent_context(request: Request) -> AgentContext:
    """FastAPI dependency that provides an AgentContext."""
    return AgentContext(
        supabase=request.app.state.supabase,
        settings=settings,
        logger=logging.getLogger("jarvis.agents"),
    )
