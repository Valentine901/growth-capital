from getpass import getpass

from sqlalchemy import select
from sqlalchemy.orm import Session

from settings.database_engine import SessionLocal
from models.tables import User, UserRole
from dependencies.security import BaseSecurity  


def create_admin(
    db: Session,
    email: str,
    password: str,
    first_name: str,
    last_name: str,
    phone: str,
) -> User:
    email = email.strip().lower()

    existing = db.scalar(select(User).where(User.email == email))
    if existing:
        raise ValueError(f"A user with email {email} already exists.")

    admin = User(
        first_name=first_name.strip(),
        last_name=last_name.strip(),
        email=email,
        phone=phone.strip(),
        password=BaseSecurity.hash_password(password),
        role=UserRole.ADMIN,  # CHANGE if your enum member is named differently
        is_admin=True,
        is_user=False,
    )
    db.add(admin)
    db.commit()
    db.refresh(admin)
    return admin


def main() -> None:
    email = input("Admin email: ")
    first_name = input("First name: ")
    last_name = input("Last name: ")
    phone = input("Phone: ")
    password = getpass("Password: ")
    confirm = getpass("Confirm password: ")

    if password != confirm:
        raise SystemExit("Passwords do not match. Nothing was created.")
    if len(password) < 8:
        raise SystemExit("Password must be at least 8 characters. Nothing was created.")

    db = SessionLocal()
    try:
        admin = create_admin(db, email, password, first_name, last_name, phone)
        print(f"Admin created: {admin.email} (id: {admin.id})")
    except Exception as exc:
        db.rollback()
        raise SystemExit(f"Failed: {exc}")
    finally:
        db.close()


if __name__ == "__main__":
    main()