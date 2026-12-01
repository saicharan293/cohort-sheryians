# Image Upload using Multer and ImageKit

This project demonstrates how to upload images to ImageKit using Multer in Node.js, authenticate users using JWT, and store post details in MongoDB.

## 1. Technologies Used

- **Node.js & Express:** Backend development.
- **Multer:** Handles image uploads from the frontend.
- **ImageKit:** Stores uploaded images in cloud storage.
- **MongoDB & Mongoose:** Stores post information.
- **JWT:** Authenticates users.
- **Cookie Parser:** Reads authentication cookies.
- **dotenv:** Manages environment variables.

## 2. Installation

Install the required dependencies:

```bash
npm install express multer @imagekit/nodejs jsonwebtoken mongoose dotenv cookie-parser
```

## 3. Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
JWT_SECRET=your_jwt_secret
MONGO_URI=your_mongodb_connection_string
```

Get your ImageKit private key from the ImageKit dashboard under Developer Options / API Keys.

**Note:** Never expose your private keys or JWT secret in frontend code. Add `.env` to `.gitignore`.

## 4. Multer Configuration

Multer is middleware that receives files sent from the frontend.

We use `memoryStorage()` to temporarily store uploaded images in server memory instead of saving them in a local folder.

**middlewares/upload.middleware.js**

```js
const multer = require('multer');

const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5 MB
    }
});

module.exports = upload;
```

**Important:** With memory storage, Multer makes the uploaded image available through `req.file.buffer`.

## 5. ImageKit Configuration

ImageKit is a cloud-based service used to upload and store images.

**config/imagekit.js**

```js
const ImageKit = require('@imagekit/nodejs');

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

module.exports = imageKit;
```

We initialize ImageKit using our private key so that the backend can communicate with ImageKit.

## 6. Post Controller

The controller performs the following operations:

1. Retrieves the JWT token from cookies.
2. Verifies the token using `jwt.verify()`.
3. Checks whether an image has been uploaded.
4. Uploads the image to ImageKit.
5. Creates a post in MongoDB with the caption, image URL, and authenticated user's ID.
6. Sends the created post as a response.

**controllers/post.controller.js**

```js
require('dotenv').config();

const postModel = require('../models/post.model');
const ImageKit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');
const jwt = require('jsonwebtoken');

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

const createPostController = async (req, res) => {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Token not provided, unauthorized access"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({
            message: "User not authorized."
        });
    }

    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Image is required"
            });
        }

        const file = await imageKit.files.upload({
            file: await toFile(
                Buffer.from(req.file.buffer),
                'file'
            ),
            fileName: "test",
            folder: 'cohort-sheryians-insta-clone'
        });

        const post = await postModel.create({
            caption: req.body.caption,
            imgUrl: file.url,
            user: decoded.id
        });

        res.status(201).json({
            message: "post created successfully",
            post
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "failed to create a post"
        });
    }
};

module.exports = {
    createPostController
};
```

### Important Concepts

| Code | Purpose |
|---|---|
| `req.cookies.token` | Retrieves JWT from cookies |
| `jwt.verify()` | Checks whether the token is valid |
| `req.file` | Contains uploaded file information |
| `req.file.buffer` | Contains the actual image data |
| `toFile()` | Converts the Buffer into a file for ImageKit |
| `imageKit.files.upload()` | Uploads the image to ImageKit |
| `file.url` | Returns the uploaded image URL |
| `decoded.id` | Identifies the authenticated user |
| `postModel.create()` | Saves post details in MongoDB |

## 7. Post Route

We use `upload.single('image')` to receive one image from the frontend.

**routes/post.routes.js**

```js
const express = require('express');
const upload = require('../middlewares/upload.middleware');

const {
    createPostController
} = require('../controllers/post.controller');

const router = express.Router();

router.post(
    '/create',
    upload.single('image'),
    createPostController
);

module.exports = router;
```

The field name `image` must match the name sent through FormData from the frontend.

## 8. Express Configuration

Cookie Parser is required to access the JWT stored in browser cookies.

**app.js**

```js
const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/posts', require('./routes/post.routes'));

module.exports = app;
```

## 9. Frontend Request

Send the caption and image using `FormData`.

```js
const formData = new FormData();

formData.append('caption', caption);
formData.append('image', imageFile);

const response = await fetch(
    'http://localhost:3000/api/posts/create',
    {
        method: 'POST',
        credentials: 'include',
        body: formData
    }
);

const data = await response.json();

console.log(data);
```

`credentials: 'include'` allows the browser to send cookies along with the request.

Do not manually set the `Content-Type` header. The browser automatically sets the correct multipart boundary.

If frontend and backend run on different origins, configure CORS to allow credentials and the frontend origin.

## 10. Complete Upload Flow

```text
Frontend
   |
   | Caption + Image + JWT Cookie
   v
Express Server
   |
   v
Cookie Parser
   |
   v
Multer
   |
   | Receives Image
   v
JWT Verification
   |
   | Validates User
   v
ImageKit
   |
   | Uploads Image
   | Returns Image URL
   v
MongoDB
   |
   | Saves Caption, Image URL
   | and User ID
   v
Post Created Successfully
```

## 11. Important Points to Remember

- Multer handles incoming file uploads.
- `memoryStorage()` stores uploaded files temporarily in RAM.
- `req.file.buffer` provides the actual image data.
- ImageKit stores images in cloud storage.
- `toFile()` prepares the Buffer for ImageKit's upload method.
- JWT ensures only authenticated users can create posts.
- MongoDB stores the image URL instead of the actual image.
- Always validate uploaded files and limit their size.
- Handle invalid tokens, missing images, and upload failures.

## 12. Official Documentation

- [Multer Documentation](https://github.com/expressjs/multer)
- [ImageKit Node.js SDK](https://github.com/imagekit-developer/imagekit-nodejs)
- [ImageKit Documentation](https://imagekit.io/docs/)
- [JWT Documentation](https://github.com/auth0/node-jsonwebtoken)
- [Mongoose Documentation](https://mongoosejs.com/docs/)

---

**Final Summary:**

Multer receives the image from the frontend, JWT verifies the user, ImageKit stores the image in the cloud, and MongoDB stores the post details along with the ImageKit image URL.

This approach is useful for social media applications, blogging platforms, and other applications that require image uploads.