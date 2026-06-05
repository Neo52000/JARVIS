from supabase import create_client, Client
from app.config import Settings


def create_supabase_client(config: Settings) -> Client:
    """Create a Supabase client using the service role key for full access."""
    return create_client(config.supabase_url, config.supabase_service_role_key)
