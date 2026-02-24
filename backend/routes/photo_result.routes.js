import { Router } from "express";

const router = Router();

// In a real app we'd use multer here to process a multipart/form-data image upload.
// For the scope of this assignment where we just need the backend to accept an image, 
// we will accept a base64 encoded image string in the JSON body.
router.post("/photo_result", (req, res) => {
    const { image } = req.body;

    if (!image) {
        return res.status(400).json({ success: false, message: "No image provided" });
    }

    console.log("Image received! Length of base64 string:", image.length);

    res.json({
        success: true,
        message: "Photo processed successfully",
        // We echo back a success flag. We don't need to save it for this assignment 
        // unless you want to get creative!
    });
});

export default router;
