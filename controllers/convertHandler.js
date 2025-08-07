function ConvertHandler() {
  const unitsMap = {
    gal: { returnUnit: "L", spellOut: "gallons", factor: 3.78541 },
    L:   { returnUnit: "gal", spellOut: "liters", factor: 1 / 3.78541 },
    lbs: { returnUnit: "kg", spellOut: "pounds", factor: 0.453592 },
    kg:  { returnUnit: "lbs", spellOut: "kilograms", factor: 1 / 0.453592 },
    mi:  { returnUnit: "km", spellOut: "miles", factor: 1.60934 },
    km:  { returnUnit: "mi", spellOut: "kilometers", factor: 1 / 1.60934 }
  };

 

  const validUnits = Object.keys(unitsMap);
  console.log(validUnits);
 
  this.getNum = function (input) {
    const result = input.match(/^[\d/.]+/);
    if (!result) return 1;

    const value = result[0];
    if (value.includes("//")) return "invalid number";

    const parts = value.split("/");
    if (parts.length > 2) return "invalid number";

    try {
      return parts.length === 2
        ? parseFloat(parts[0]) / parseFloat(parts[1])
        : parseFloat(parts[0]);
    } catch {
      return "invalid number";
    }
  };

   this.getUnit = function (input) {
    const result = input.match(/[a-zA-Z]+$/);
    if (!result) return "invalid unit";

    const unit = result[0].toLowerCase();
    if (unit === "l") return "L";
    if (validUnits.includes(unit)) return unit;
    return "invalid unit";
    //  let unit = result[0].toLowerCase();

    // if (unit === 'l') unit = 'L';

    // return validUnits.includes(unit.toLowerCase()) ? unit : 'invalid unit';
  };

  this.getReturnUnit = function (initUnit) {
    return unitsMap[initUnit]?.returnUnit || "invalid unit";
  };

  this.spellOutUnit = function (unit) {
    return unitsMap[unit]?.spellOut || "invalid unit";
  };

  this.convert = function (initNum, initUnit) {
    const factor = unitsMap[initUnit]?.factor;
    if (!factor) return "invalid unit";

    return parseFloat((initNum * factor).toFixed(5));
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };
  
}

module.exports = ConvertHandler;
