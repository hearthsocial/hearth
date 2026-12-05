import storage from "./storage";
import { supabase } from "./supabase";

export default async function getIsFollowing(userid:string){
    let thisuser = await storage.getString("id")
    const {count,error} = await supabase.from("follows").select('follow_id',{count:"exact"}).limit(1).eq("followed",userid).eq("follower",thisuser)
    if(error)console.error(error)
    const isfollowing = count==1
    return isfollowing
}