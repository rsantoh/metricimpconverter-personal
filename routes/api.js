'use strict';

const expect = require('chai').expect;
const ConvertHandler = require('../controllers/convertHandler.js');

module.exports = function (app) {
  
  let convertHandler = new ConvertHandler();
 app.get('/api/convert', (req, res) => {

      console.log("convert api call");
      const input = req.query.input;
      console.log(input);

      const num = convertHandler.getNum(input);
      const unit = convertHandler.getUnit(input);

      if (num === "invalid number" && unit === "invalid unit") {
        return res.json({ error: "invalid number and unit" });
      } else if (num === "invalid number") {
        return res.json({ error: "invalid number" });
      } else if (unit === "invalid unit") {
        return res.json({ error: "invalid unit" });
      }

      const returnUnit = convertHandler.getReturnUnit(unit);
      const returnNum = convertHandler.convert(num, unit);
      const string = convertHandler.getString(num, unit, returnNum, returnUnit);

      res.json({
        initNum: num,
        initUnit: unit,
        returnNum,
        returnUnit,
        string
      });
    });
};
