import { test, expect } from "@playwright/test";
import { Registerpage } from "../Pages/Registerpagefile";


test.beforeAll('start execution',async({})=>{
    console.log('starting execution');
    
})
let Register;

test.beforeEach('Prereuisites', async ({ page }) => {
    Register = new Registerpage(page);
    await Register.prerequosties();
});

test('REG_01	Register with valid details -Positive', async ({ page }) => {
    await Register.registerprosess();
});

test('REG_02 :	Register with invalid email format/Negative', async ({ page }) => {
    await Register.invalidemail();
});

test('REG_03 :	Submit registration with all fields empty	Negative', async ({ page }) => {
    await Register.emptyfields();
});

// REG_04	Enter password shorter than the minimum length	Boundary

test('REG_04 :	Enter password shorter than the minimum length	Boundary', async ({ page }) => {
    await Register.shorterpwd();
});

// REG_05	Enter different password and confirm password	Negative

test('REG_05	Enter different password and confirm password', async ({ page }) => {
    await Register.enterbothpwddiff();
});

// REG_06	Enter password with maximum allowed length	Boundary

test('REG_06	Enter password with maximum allowed length	Boundary', async ({ page }) => {
    await Register.longpwd();
})


test.afterAll('start execution',async({})=>{
    console.log('Test execution completed');
    
})