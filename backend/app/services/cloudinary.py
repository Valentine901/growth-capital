import cloudinary.uploader 
import mimetypes

def upload_img(file):
    result = cloudinary.uploader.upload(
        file.file,
        folder="growth-capital-giftcard",
        resource_type="image"
    )

    return {
        "url": result["secure_url"],
        "public_id": result["public_id"]
    }