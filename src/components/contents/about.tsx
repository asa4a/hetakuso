import { MainImg } from "@/components/contents/main_img"

export function AboutMe(){
    return (
        <>
        <div className = "max-w-[200px] mx-auto pb-5">
				<MainImg />
		</div>
			<h2 className="mx-auto align-center text-center font-bold">hetakuso <span className="font-normal text-sm">(he/him)</span></h2>
            <p className="mx-auto text-justify text-center max-w-[500px]">
                - a competitive programming enthusiast who hates working on projects.<br />
                - also hates geometry and physics. (and chem).<br />
                - a highschooler too. <br />
                - i play tons of rhythm games but i mostly play <i>pjdiva</i>/<i>pjsekai</i>. cuz i love vocaloids. <br />
                - vkei, anime, manga otaku <br />
                - oh yeah, i do write, draw, and edit mograph sometimes. <br />
                - and uhh i love <i>needy streamer overdose</i> (yes i'm mixing up the name).
            </p>
        </>
    )
}