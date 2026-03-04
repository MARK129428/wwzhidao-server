import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
import * as bcrypt from 'bcrypt';

export type UserDocument = User & Document & {
    comparePassword(candidatePassword: string): Promise<boolean>
}

@Schema({timestamps: true})
export class User {
    @Prop({required: true})
    username:string;

    @Prop({required: false})
    wechatId:string;
 
    @Prop({required: false})
    email?:string;
 
    @Prop({required: false})
    phone:string;
 
    @Prop({required: false})
    avatar?:string;
 
    @Prop({default: ['user']})
    roles?:string[];
 
    @Prop({default: false})
    isActive:boolean;
 
    @Prop()
    password?:string;
 
    @Prop()
    realName?:string;
 
    @Prop({enum: ['male' , 'female' , 'other'], default: 'other'})
    gender?:'male' | 'female' | 'other';
 
    @Prop()
    isCard?:string;

    @Prop({default: false})
    isVerfied: boolean;

    @Prop()
    brithDate?: Date;

    @Prop({default: false})
    isVip?: boolean;

    @Prop()
    vipExpireTime?: Date;

    @Prop({default: 0})
    aiInterviewRemainingCount: number;
 
    @Prop({default: 0})
    aiInterviewRemainingMinutes: number;
 
    @Prop({default: 0})
    wwCoinBalance: number;
 
    @Prop({default: 0})
    resumeRemainingCount: number;
 
    @Prop({default: 0})
    specialRemainingCount: number;
 
    @Prop({default: 0})
    behaviorRemainingCount: number;
 
    @Prop()
    lastLoginDate?: Date;

    @Prop()
    lastLoginLocation?: string;

    
    @Prop({unique: true, sparse: true})
    openid?:string;
    
    @Prop({unique: true, sparse: true})
    unionid?:string;
    
    @Prop()
    wechartNickname?:string;
    
    @Prop()
    wechartAvatar?:string;
    
    @Prop({default: false})
    isWecharBound:string;
        
    @Prop()
    wechartBoundTime?:Date;
}

export const UserSchema = SchemaFactory.createForClass(User)

// 保存前加密
UserSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }

    const salt = await bcrypt.genSalt(10)

    if (this.password) {
        this.password = await bcrypt.hash(this.password, salt)
    }
})

// 对比密码
UserSchema.methods.comparePassword = async function (candidatePassword:string) {
    return await bcrypt.compare(candidatePassword, this.password)
}

 