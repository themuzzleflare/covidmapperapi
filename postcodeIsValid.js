// Copyright © 2021-2022 Paul Tavitian

module.exports = (postcode) => {
    return (
        (postcode >= 2000 && postcode <= 2599) ||
        (postcode >= 2619 && postcode <= 2899) ||
        (postcode >= 2921 && postcode <= 2999)
    );
};
