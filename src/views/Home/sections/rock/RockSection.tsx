import FlipCard from "../../../../componets/FlipCard/FlipCard";

import rock_alice_cooper_2026 from "../../../../assets/images/rock/rock_alice_cooper_2026.webp"
import rock_twisted_sister_2026 from "../../../../assets/images/rock/rock_twisted_sister_2026.webp"
import rock_acdc_2026 from "../../../../assets/images/rock/rock_acdc_2026.webp"
import rock_iron_maden_2026 from "../../../../assets/images/rock/rock_iron_maden_2026.webp"
import rock_gunsnroses_2026 from "../../../../assets/images/rock/rock_guns_n_roses_2026.webp"
import rock_lynyrd_skynyrd_2026 from "../../../../assets/images/rock/rock_lynyrd_skynyrd_2026.webp"
import rock_motleycrue_2026 from "../../../../assets/images/rock/rock_motley_crue_2026.webp"
import rock_theoffspring_2025 from "../../../../assets/images/rock/rock_theoffspring_2025.webp"
import rock_acdc_2025 from "../../../../assets/images/rock/rock_acdc_2025.webp"
import rock_kiss_2023 from "../../../../assets/images/rock/rock_kiss_2023.webp"
import rock_scorpions_2023 from "../../../../assets/images/rock/rock_scorpions_2023.webp"
import rock_deep_purple_2017 from "../../../../assets/images/rock/rock_deep_purple_2017.webp"
import rock_massacration_2023 from "../../../../assets/images/rock/rock_massacration_2023.webp"
import rock_velhas_virgens_2024 from "../../../../assets/images/rock/rock_velhas_virgens_2024.webp"

import {
    RockContainer,
    RockTitle,
    RockDescription,
    RockGrid,
} from "./RockSection.styles";



interface RockArgs {
    description: string;
    shows: any;
}

export default function RockSection(args: RockArgs) {
    return (
        <RockContainer id="rock">
            <RockTitle>Rock and Roll 🤘</RockTitle>
            <RockDescription>{args.description}</RockDescription>
            <RockGrid>
                <FlipCard
                    image={rock_alice_cooper_2026.src}
                    title='Alice Cooper'
                    subtitle='Alice`s Attic'
                    note='Windsor, ON, Canada'
                    date={args.shows.alicecooper2026.date}
                    text={args.shows.alicecooper2026.description} />

                <FlipCard
                    image={rock_twisted_sister_2026.src}
                    title='Twisted Sister'
                    subtitle='Featuring Sebastian Bach on Lead Vocals'
                    note='Niagara Falls, ON, Canada'
                    date={args.shows.twisted_sister2026.date}
                    text={args.shows.twisted_sister2026.description} />

                <FlipCard
                    image={rock_acdc_2026.src}
                    title='AC/DC'
                    subtitle='Power up Tour 2026'
                    note='Toronto, ON, Canada'
                    date={args.shows.acdc2026.date}
                    text={args.shows.acdc2026.description}
                    moreText={args.shows.acdc2026.moreText}
                    moreUrl={args.shows.acdc2026.moreUrl} />
                <FlipCard
                    image={rock_iron_maden_2026.src}
                    title='Iron Maiden'
                    subtitle='Run For Your Lives World Tour 2026'
                    note='Toronto, ON, Canada'
                    date={args.shows.ironmaiden2026.date}
                    text={args.shows.ironmaiden2026.description} />
                <FlipCard
                    image={rock_gunsnroses_2026.src}
                    title="Guns N' Roses"
                    subtitle='World Tour 2026'
                    note='Toronto, ON, Canada'
                    date={args.shows.gunsnroses.date}
                    text={args.shows.gunsnroses.description} />
                <FlipCard
                    image={rock_lynyrd_skynyrd_2026.src}
                    title="Lynyrd Skynyrd"
                    subtitle='Lynyrd Skynyrd x Foreigner'
                    note='Toronto, ON, Canada'
                    date={args.shows.lynyrd_skynyrd.date}
                    text={args.shows.lynyrd_skynyrd.description} />
                <FlipCard
                    image={rock_motleycrue_2026.src}
                    title='Mötley Crüe'
                    subtitle='The Return Of The Carnival Of Sins'
                    note='Toronto, ON, Canada'
                    date={args.shows.motleycrue.date}
                    text={args.shows.motleycrue.description} />
                <FlipCard
                    image={rock_theoffspring_2025.src}
                    title='The Offspring'
                    subtitle='Supercharged 2025'
                    note='Toronto, ON, Canada'
                    date={args.shows.theoffspring.date}
                    text={args.shows.theoffspring.description} />

                <FlipCard
                    image={rock_acdc_2025.src}
                    title='AC/DC'
                    subtitle='Power up Tour 2025'
                    note='Cleveland, OH, USA'
                    date={args.shows.acdc2025.date}
                    text={args.shows.acdc2025.description} />

                <FlipCard
                    image={rock_velhas_virgens_2024.src}
                    title='Velhas Virgens'
                    subtitle='O bar me chama'
                    note='Joinville, SC, Brazil'
                    date={args.shows.velhasvirgens.date}
                    text={args.shows.velhasvirgens.description} />

                <FlipCard
                    image={rock_massacration_2023.src}
                    title='Massacration'
                    subtitle='Metal is my life'
                    note='Joinville, SC, Brazil'
                    date={args.shows.massacration.date}
                    text={args.shows.massacration.description} />

                <FlipCard
                    image={rock_kiss_2023.src}
                    title='Kiss'
                    subtitle='End of the road'
                    note='Florianópolis, SC, Brazil'
                    date={args.shows.kiss.date}
                    text={args.shows.kiss.description} />

                <FlipCard
                    image={rock_scorpions_2023.src}
                    title='Scorpions'
                    subtitle='Rock Believer 2023'
                    note='Florianópolis, SC, Brazil'
                    date={args.shows.scorpions.date}
                    text={args.shows.scorpions.description} />

                <FlipCard
                    image={rock_deep_purple_2017.src}
                    title='Deep Purple, Cheap Trick & Tesla'
                    subtitle='Solid Rock Tour'
                    note='Curitiba, PR, Brazil'
                    date={args.shows.deeppurple.date}
                    text={args.shows.deeppurple.description} />
            </RockGrid>
        </RockContainer>
    );
}