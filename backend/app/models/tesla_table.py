from sqlalchemy import Float, Integer, String, Enum, DateTime, func, ForeignKey, UUID 
from settings.database_engine import Base 
from sqlalchemy.orm import Mapped, mapped_column, relationship
from models.tesla_enums import CarModelEnum, InteriorColorEnum, ExteriorColorEnum, PackagesEnum, WheelsEnum, PaymentMethod, PaymentStatus
from datetime import datetime
from typing import List, Annotated
import uuid

CreatedAt = Annotated[datetime, mapped_column(DateTime(timezone=True), server_default=func.now())]

class TeslaUser(Base):
    __tablename__ = "tesla_users"
    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, index=True, unique=True, default=uuid.uuid4())
    email: Mapped[str] = mapped_column(String, unique=True, nullable=False)
    password: Mapped[str] = mapped_column(String, nullable=False)
    configurators: Mapped[List["ConfigureTesla"]] = relationship("ConfigureTesla", back_populates="user")
    test_drives: Mapped[List["TestDrive"]] = relationship("TestDrive", back_populates="user")

class GiftCard(Base):
    __tablename__ = "gift_cards"
    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, index=True, default=uuid.uuid4)
    user_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("tesla_users.id", ondelete="CASCADE"), nullable=False)
    image: Mapped[str] = mapped_column(String, nullable=False)
    code: Mapped[str | None] = mapped_column(String, nullable=True)
    public_id: Mapped[str | None] = mapped_column(String, nullable=True)
    created_at: Mapped[CreatedAt]

class ConfigureTesla(Base):
    __tablename__ = "tesla_configurators"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, unique=True)
    model: Mapped[CarModelEnum] = mapped_column(Enum(CarModelEnum), default=CarModelEnum.TESLA_NEURALINK_V1, nullable=False)
    interior_color: Mapped[InteriorColorEnum] = mapped_column(Enum(InteriorColorEnum), default=InteriorColorEnum.ALL_BLACK, nullable=False)
    exterior_color: Mapped[ExteriorColorEnum] = mapped_column(Enum(ExteriorColorEnum), default=ExteriorColorEnum.DEEP_BLUE_METALLIC, nullable=False)
    wheel: Mapped[WheelsEnum] = mapped_column(Enum(WheelsEnum), default=WheelsEnum.AERO_19, nullable=False)
    packages: Mapped[PackagesEnum] = mapped_column(Enum(PackagesEnum), default=PackagesEnum.COLD_WEATHER ,nullable=False)
    estimated_total: Mapped[float] = mapped_column(Float, nullable=False)
    crypto_currency: Mapped[PaymentMethod] = mapped_column(Enum(PaymentMethod), default=PaymentMethod.BITCOIN, nullable=True)
    payment_status: Mapped[PaymentStatus] = mapped_column(Enum(PaymentStatus), default=PaymentStatus.PENDING)
    crypto_address: Mapped[str] = mapped_column(String, nullable=True)
    user_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("tesla_users.id"))
    user: Mapped["TeslaUser"] = relationship("TeslaUser", back_populates="configurators")


class TestDrive(Base):
    __tablename__ = "test_drives"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, unique=True)
    full_name: Mapped[str] = mapped_column(String, nullable=False)
    email_address: Mapped[str] = mapped_column(String, nullable=False)
    phone: Mapped[str] = mapped_column(String, nullable=False)
    vehicle_model: Mapped[CarModelEnum] = mapped_column(Enum(CarModelEnum), default=CarModelEnum.TESLA_NEURALINK_V1, nullable=False)
    preferred_date: Mapped[datetime] = mapped_column(DateTime, server_default=func.now(), nullable=False)
    preferred_time: Mapped[datetime] = mapped_column(DateTime, nullable=False)
    preferred_location: Mapped[str] = mapped_column(String, nullable=False)
    zip_code: Mapped[str] = mapped_column(String, nullable=False)
    estimated_total: Mapped[float] = mapped_column(Float, nullable=False)
    crypto_currency: Mapped[PaymentMethod] = mapped_column(Enum(PaymentMethod), default=PaymentMethod.BITCOIN, nullable=True)
    payment_status: Mapped[PaymentStatus] = mapped_column(Enum(PaymentStatus), default=PaymentStatus.PENDING)
    crypto_address: Mapped[str] = mapped_column(String, nullable=True)
    user_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("tesla_users.id"))
    user: Mapped["TeslaUser"] = relationship("TeslaUser", back_populates="test_drives")


class TeslaMessage(Base):
    __tablename__ = "tesla_messages"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True, unique=True)
    email: Mapped[str] = mapped_column(String, nullable=False)
    full_name: Mapped[str] = mapped_column(String, nullable=False)
    phone: Mapped[str] = mapped_column(String, nullable=False)
    content: Mapped[str] = mapped_column(String, nullable=False)