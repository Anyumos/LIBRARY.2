const { Schema, model } = require("mongoose")

const Book = new Schema({
    title:
    {
        type: String,
        required: [true, "Title kiritilishi shart"],
        unique: true,
        set: value => value.trim(),
        minLength: [3, "Kamida 3 ta harfdan iborat bolsin"],
        match: [/^[a-zA-Z]+$/, "faqat harf kiriting"],
    },
    pages: {
        type: Number,
        required: true,
        max: [10, "Sahifa kamida 10 bet boishi kerak"]
    },
    published_year: {
        type: String,
        required: false,
        default: null,
        max: new Date().getFullYear()
    },
    image_url: {
        type: String,
        required: false,
        minLength: [15, "Kamida 15 ta harfdan iborat bolsin"]
    },
    description: {
        type: String,
        required: false,
        maxLength: 10000,
        trim: true
    },
    genre: {
        type: String,
        required: false,
        set: value => value.trim().toLowerCase(),
        enum: {
            values: [
                "historical", "drama", "horror", "romance", "detective",
                "documantry", "science fiction", "fantasy", "comedy", "reality",
                "animation", "advanture", "melodrama", "action"
            ],
            message: `{VALUE} bunday qiymat qabul qilinmaydi`
        }
    },
    period: {
        type: String,
        required: false,
        set: value => value.trim().toUpperCase(),
        enum: {
            values: ["temuriylar davri", "jadid adabiyoti", "sovet davri", "mustaqillik davri"],
            message: `{VALUE} bunday qiymat qabul qilinmaydi`
        }
    },
    published_home: {
        type: String,
        required: false,
        maxLength: 100,
        trim: true
    },
    author_id: {
        type: Schema.Types.ObjectId,
        ref: "Author",
        required: true
    }
},
    {
        versionKey: false,
        timestamps: true
    }
)

const BookSchema = model("Book", Book)
module.exports = BookSchema