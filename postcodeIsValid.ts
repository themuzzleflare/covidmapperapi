// Copyright © 2022 Paul Tavitian

export default (postcode: string): boolean => {
    const postcodeNum: number = parseInt(postcode);
    return (
        (postcodeNum >= 2000 && postcodeNum <= 2599) ||
        (postcodeNum >= 2619 && postcodeNum <= 2899) ||
        (postcodeNum >= 2921 && postcodeNum <= 2999)
    );
};
