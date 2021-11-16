// Copyright © 2021 Paul Tavitian

module.exports = () => {
  const xlsx = require("xlsx");
  const file = xlsx.readFile("source.xlsx");

  const vaccinationsByRawLgaName = {};

  xlsx.utils
  .sheet_to_json(file.Sheets[file.SheetNames[0]], {
    range: "A9:F9999",
  })
  .forEach((row) => {
    const state = row["State of Residence"];

    if (state === "New South Wales") {
      const lgaName = row["LGA 2019 Name of Residence"];
      const secondDosePct = row["% Received dose 2"];

      if (secondDosePct !== "N/A")
        vaccinationsByRawLgaName[lgaName] = secondDosePct;
    }
  });

  return vaccinationsByRawLgaName;
};
