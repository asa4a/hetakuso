import { AspectRatio } from "@/components/ui/aspect-ratio"

export function MainImg(){
    return (
        <AspectRatio ratio={1 / 1}>
            <img src="/assets/main_pfp.png" title="ku_r00x on twt" className="rounded-md object-cover"></img>
        </AspectRatio>
    )
}