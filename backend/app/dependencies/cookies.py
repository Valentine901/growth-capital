from fastapi import Response
from settings.config import settings 
from datetime import timedelta

class BaseCookie:
    @staticmethod
    def _options() -> dict:
        is_production = settings.APP_ENV == "production"
        return {
            "httponly": True,
            "secure": True,
            "samesite": "none" if is_production else "lax"
        }

    @staticmethod
    def set_cookie(response: Response, token, type: str = "access_token", expires_at):
        response.set_cookie(
            key= type,
            value=token,
            max_age=expires_at,
            **BaseCookie._options()
        )

    @staticmethod
    def set_auth_cookies(response: Response, access_token: str, refresh_token: str) -> None:
        BaseCookie.set_cookie(
            response, 
            token=access_token,
            type="access_token",
            expires_at=60 * settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )
        BaseCookie.set_cookie(
            response, 
            token=refresh_token,
            type="refresh_token",
            expires_at=60 * 60 * 24 * settings.REFRESH_TOKEN_EXPIRE_DAYS
        )