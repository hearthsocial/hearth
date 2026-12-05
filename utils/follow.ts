import storage from "./storage";
import { supabase } from "./supabase";
export default async function follow(userid:string,alreadyFollowed:boolean){
let thisuser = await storage.getString("id")
if(!alreadyFollowed){
const {error} = await supabase.from("follows").insert({followed:userid,follower:thisuser})
if(error)console.error(error)
}else{
    const {error} = await supabase.from("follows").delete().eq("followed",userid).eq("follower",thisuser)
}
}