const { Schema, model } = require("mongoose")

const Author = new Schema({
    full_name:
    {
        type: String,
        required: [true, "full_name kiritilishi shart"],
        unique: false,
        set: value => value.trim(),
        minLength: [3, "Kamida 3 ta harfdan iborat bolsin"],
        match: [/^[a-zA-Z]+$/, "faqat harf kiriting"],
        trim: true
    },
    birth_year: {
        type: Number,
        required: true,
        max: [new Date().getFullYear() - 15, "Adib kamida 16 yosh boishi kerak"],
        min: 0
    },
    death_year: {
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
    bio: {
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
    creativity: {
        type: String,
        required: false,
        maxLength: 1000
    },
    region: {
        type: String,
        required: false,
        maxLength: 50
    }
},
{
    versionKey: false,
    timestamps: true
}
)

Author.statics.findByFullName = function(value) {
    return this.find({full_name: value})
}

const AuthorSchema = model("Author", Author)
module.exports = AuthorSchema