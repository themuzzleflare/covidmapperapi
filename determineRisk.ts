// Copyright © 2021-2022 Paul Tavitian

import LGARisk from "./LGARisk";

export default (secondDose: string, weeklyCaseCount: number): LGARisk => {
    if (weeklyCaseCount === 0) {
        return 0;
    }

    secondDose = secondDose
        .replace('N/A', '0%')
        .replace('>95%', '96%')
        .replace('%', '');

    const secondDoseNum: number = parseFloat(secondDose) * 0.01;

    if (weeklyCaseCount >= 1000) {
        return 3;
    }

    if (weeklyCaseCount >= 500 && weeklyCaseCount < 1000) {
        if (secondDoseNum < 95) {
            return 3;
        } else {
            return 2;
        }
    }

    if (weeklyCaseCount >= 100 && weeklyCaseCount < 500) {
        if (secondDoseNum <= 0.8) {
            return 3;
        }
        if (secondDoseNum > 0.8 && secondDoseNum < 0.95) {
            return 2;
        }
        if (secondDoseNum >= 0.95) {
            return 1;
        }
    }

    if (weeklyCaseCount < 100) {
        if (secondDoseNum <= 0.8) {
            return 2;
        } else {
            return 1;
        }
    }

    return 1;
};
