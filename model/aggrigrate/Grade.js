var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var GradeSchema = new Schema({
    people_id: { type: Schema.Types.ObjectId, ref: 'People' },
    grade_name: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
},
    { timestamps: true });

var Grade = mongoose.model('Grade', GradeSchema);
module.exports = Grade;