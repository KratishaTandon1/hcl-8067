export const greet = (name) => {
    return `Hello, ${name}`;
};

export const greetInHindi = (name) => {
    return `Namaste, ${name}`;
};

export const processOrder=(data, dependency)=>{
    const paymentInfo = dependency.getPaymentInfo(data.amount);
    return paymentInfo;
}

const processPayment=(amount)=>{
    console.log(`Processing payment of ${amount}`);
    return {status: "success", id: Math.random(), amount: amount};
}

describe("order feature",()=>{
    test("that it process the order correctly",()=>{
        console.log("i am mocked proces payment function");
        return {id: "123", amount};
    });
    const expected= {id:"123", amount:5000};
    const actual=processOrder({amount:5000},
        {processPayment:mockedProcessPayment},
    );
    assert.deepStrictEqual(actual, expected);
});