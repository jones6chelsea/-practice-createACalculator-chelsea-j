const getAbsoluteValue = (num) => Math.abs(num);

const calculatePower = (base, exponent) => Math.pow(base, exponent);

const calculateSquareRoot = (num) => Math.sqrt(num);

const findMaxAndMin = (numbers) => {
    return {
        max: Math.max(...numbers),
        min: Math.min(...numbers)
    };
};

const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

const customRoundNumber = (num, decimalPlaces) => Number(num.toFixed(decimalPlaces));


function runCalculatorTests() {
    console.log("--- Calculator Tests ---");
    
    const absResult = getAbsoluteValue(-45.67);
    console.log(`Absolute value of -45.67: ${absResult}`);

    const powerResult = calculatePower(5, 3);
    console.log(`5 raised to the power of 3: ${powerResult}`);

    const sqrtResult = calculateSquareRoot(144);
    console.log(`Square root of 144: ${sqrtResult}`);

    const numList = [3, 78, "-12", 0.5, 27];
    const minMaxResult = findMaxAndMin(numList);
    console.log(`Min and Max of [3, 78, "-12", 0.5, 27]: Largest = ${minMaxResult.max}, Smallest = ${minMaxResult.min}`);

    const randomResult = generateRandomNumber(1, 50);
    console.log(`Random number between 1 and 50: ${randomResult}`);

    const roundResult = customRoundNumber(23.67891, 2);
    console.log(`23.67891 rounded to 2 decimal places: ${roundResult}`);
}

runCalculatorTests();
