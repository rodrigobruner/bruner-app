import ProjectCard from "../../../../componets/ProjectCard/ProjectCard";

import {
    PortifolioContainer,
    PortifolioTitle,
    ProjectsGrid,
} from "./PortfolioSection.styles"

import vsfood from "../../../../assets/images/portifolio/vs-food.webp"
import vscentral from "../../../../assets/images/portifolio/vs-central.webp"
import vsdui from "../../../../assets/images/portifolio/vsd-ui.webp"
import outofthenest from "../../../../assets/images/portifolio/out_of_the_nest.webp"
import vehiclereservation from "../../../../assets/images/portifolio/vehicle_reservation.webp"
import cleverowl from "../../../../assets/images/portifolio/clever_owl.webp"


interface PortifolioArgs {
    description:string;
    projects:any;
    viewOnGithub:string;
}

export default function PortfolioSection(args: PortifolioArgs) {

    return (
        <PortifolioContainer id="portfolio">
            <PortifolioTitle>{args.description}</PortifolioTitle>
            <ProjectsGrid>
                <ProjectCard
                    imageUrl={vsdui.src}
                    imageAlt={args.projects.vsd_ui.title}
                    title={args.projects.vsd_ui.title}
                    description={args.projects.vsd_ui.description}
                    url="https://www.videosoft.com.br/"
                    viewOnGithub=""
                    company={args.projects.vsd_ui.company}
                />
                <ProjectCard
                    imageUrl={vscentral.src}
                    imageAlt={args.projects.vs_central.title}
                    title={args.projects.vs_central.title}
                    description={args.projects.vs_central.description}
                    url="https://www.videosoft.com.br/"
                    viewOnGithub=""
                    company={args.projects.vs_central.company}
                />
                <ProjectCard
                    imageUrl={vsfood.src}
                    imageAlt={args.projects.vs_food.title}
                    title={args.projects.vs_food.title}
                    description={args.projects.vs_food.description}
                    url="https://www.videosoft.com.br/"
                    viewOnGithub=""
                    company={args.projects.vs_food.company}
                />
                <ProjectCard
                    imageUrl={outofthenest.src}
                    imageAlt={args.projects.out_of_the_nest.title}
                    title={args.projects.out_of_the_nest.title}
                    description={args.projects.out_of_the_nest.description}
                    url="https://github.com/rodrigobruner/out_of_the_nest_android_app/"
                    viewOnGithub={args.viewOnGithub}
                />
                <ProjectCard
                    imageUrl={vehiclereservation.src}
                    imageAlt={args.projects.vehicle_reservation.title}
                    title={args.projects.vehicle_reservation.title}
                    description={args.projects.vehicle_reservation.description}
                    url="https://github.com/rodrigobruner/car-reservation-system/"
                    viewOnGithub={args.viewOnGithub}
                />
                <ProjectCard
                    imageUrl={cleverowl.src}
                    imageAlt={args.projects.clever_owl.title}
                    title={args.projects.clever_owl.title}
                    description={args.projects.clever_owl.description}
                    url="https://github.com/rodrigobruner/cleverOwl/"
                    viewOnGithub={args.viewOnGithub}
                />
            </ProjectsGrid>
        </PortifolioContainer>
    );


}