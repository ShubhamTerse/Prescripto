
import { v2 as cloudinary } from 'cloudinary';

const connectCloudinary = async () => {

    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_NAME.trim(),
        api_key: process.env.CLOUDINARY_API_KEY.trim(),
        api_secret: process.env.CLOUDINARY_SECRET_KEY.trim(),
        secure: true
    });

    try {
        const result = await cloudinary.api.ping();
        console.log("Cloudinary Connected:", result.status);
    } catch (error) {
        console.error(
            "Cloudinary Error:",
            error.error?.message || error.message
        );
    }
};

export default connectCloudinary;
