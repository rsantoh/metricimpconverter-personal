const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function(){
   console.log("unit test responses");
   test('Should correctly read a whole number input', () => {
    assert.strictEqual(convertHandler.getNum('32L'), 32);
  });

  test('Should correctly read a decimal number input', () => {
    assert.strictEqual(convertHandler.getNum('3.1mi'), 3.1);
  });

  test('Should correctly read a fractional input', () => {
    assert.strictEqual(convertHandler.getNum('1/2km'), 0.5);
  });

  test('Should correctly read a fractional input with a decimal', () => {
    assert.approximately(convertHandler.getNum('5.4/3kg'), 1.8, 0.01);
  });

  test('Should return error on double-fraction (3/2/3)', () => {
    assert.strictEqual(convertHandler.getNum('3/2/3lbs'), 'invalid number');
  });

  test('Should default to 1 if no numerical input is provided', () => {
    assert.strictEqual(convertHandler.getNum('kg'), 1);
  });

  test('Should correctly read each valid input unit', () => {
    const units = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    units.forEach(unit => {
      assert.strictEqual(convertHandler.getUnit('32' + unit), unit);
    });
  });

  test('Should return error for invalid input unit', () => {
    assert.strictEqual(convertHandler.getUnit('32g'), 'invalid unit');
  });

  test('Should return correct return unit for each valid input unit', () => {
    const pairs = {
      gal: 'L', L: 'gal',
      mi: 'km', km: 'mi',
      lbs: 'kg', kg: 'lbs'
    };
    Object.keys(pairs).forEach(unit => {
      assert.strictEqual(convertHandler.getReturnUnit(unit), pairs[unit]);
    });
  });

  test('Should return spelled-out string unit for each valid input unit', () => {
    const spellings = {
      gal: 'gallons', L: 'liters',
      mi: 'miles', km: 'kilometers',
      lbs: 'pounds', kg: 'kilograms'
    };
    Object.entries(spellings).forEach(([unit, full]) => {
      assert.strictEqual(convertHandler.spellOutUnit(unit), full);
    });
  });

  test('Should correctly convert gal to L', () => {
    assert.approximately(convertHandler.convert(1, 'gal'), 3.78541, 0.00001);
  });

  test('Should correctly convert L to gal', () => {
    assert.approximately(convertHandler.convert(3.78541, 'L'), 1, 0.00001);
  });

  test('Should correctly convert mi to km', () => {
    assert.approximately(convertHandler.convert(1, 'mi'), 1.60934, 0.00001);
  });

  test('Should correctly convert km to mi', () => {
    assert.approximately(convertHandler.convert(1.60934, 'km'), 1, 0.00001);
  });

  test('Should correctly convert lbs to kg', () => {
    assert.approximately(convertHandler.convert(1, 'lbs'), 0.453592, 0.00001);
  });

  test('Should correctly convert kg to lbs', () => {
    assert.approximately(convertHandler.convert(0.453592, 'kg'), 1, 0.00001);
  });
});