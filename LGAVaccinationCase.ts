// Copyright © 2022 Paul Tavitian

export default interface LGAVaccinationCase {
    lga_name: string;
    date: string;
    lga_code: string;
    eligiblePopulation: string;
    percPopFullyVaccinatedRange: string;
    percPopAtLeastFirstDoseRange: string;
    percPopAtLeastFirstDose10WidthRange: string;
    percPopFullyVaccinated10WidthRange: string;
    percPopAtLeastFirst_commonwealth: string;
    percPopFullyVaccinated_commonwealth: string;
}
