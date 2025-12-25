import mongoose,{Schema,model,models} from "mongoose";

export const Vedio_Dimensions={
    width:1080,
    height:1920
}as const;

export interface IVedio{
    _id?:mongoose.Types.ObjectId;
    title:string;
    description:string;
    vedioUrl:string;
    controls?:boolean; 
    transformation?:{
        height:number;
        width:number;
        quality?:number;
    }; 
}

const vedioSchema=new Schema<IVedio>(
    {
        title: {type:String ,required:true},
        description: {type:String ,required:true},
        vedioUrl: {type:String ,required:true},
        controls: {type:Boolean ,default:true},
        transformation:{
            height:{type:Number, default:Vedio_Dimensions.height},
            width:{type:Number, default:Vedio_Dimensions.width},
            quality:{type:Number, min:1,max:100}
        }
    },
    {
        timestamps:true
    }
)

const Vedio = models?.Vedio || model<IVedio>("Vedio",vedioSchema)

export default Vedio;