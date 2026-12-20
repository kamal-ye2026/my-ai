import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();
const app=express();
app.use(express.json({limit:"1mb"}));
app.use(express.static("public"));
app.post("/api/chat",async(req,res)=>{
 try{
  const message=String(req.body?.message||"").trim();
  if(!message)return res.status(400).json({error:"اكتب رسالة أولاً."});
  if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:"لم يتم إعداد مفتاح API على الخادم."});
  const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
  const response=await client.responses.create({
   model:process.env.OPENAI_MODEL||"gpt-4o",
   instructions:"أنت My AI، مساعد ذكي مفيد وواضح. أجب باللغة العربية ما لم يطلب المستخدم لغة أخرى.",
   input:message
  });
  res.json({reply:response.output_text||"لم أتمكن من إنشاء رد."});
 }catch(error){console.error(error);res.status(500).json({error:"تعذر إكمال الطلب حالياً."});}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log("My AI running on port "+port));