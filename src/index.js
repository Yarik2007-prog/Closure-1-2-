"use strict";

function createLogger(prefix) {
    return function (message) {
        return `${prefix}: ${message}`;
    };
}

const authLogger = createLogger("AUTH");
const apiLogger = createLogger("API");

console.log(authLogger("User logged in"));
console.log(apiLogger("Request failed"));

console.log("=========");

function createLimiter(limit) {
    let limitedNumber = 0;

    return function () {
        if (typeof limit !== "number" || limit === NaN) {
            return null;
        }

        if (limit > limitedNumber) {
            limitedNumber++;
            return "OK";
        }

        return "Error";
    };
}

const limited = createLimiter(2);

console.log(limited());
console.log(limited());
console.log(limited());
