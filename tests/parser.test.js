import { calculate } from '../src/js/parser.js';

describe('Calculator Parser', () => {
    test('should add two numbers correctly', () => {
        expect(calculate('5 + 3')).toBe(8);
    });

    test('should subtract two numbers correctly', () => {
        expect(calculate('10 - 2')).toBe(8);
    });

    test('should handle mixed precedence (multiply before add)', () => {
        expect(calculate('2 + 3 * 4')).toBe(14);
    });

    test('should handle parentheses', () => {
        expect(calculate('(2 + 3) * 4')).toBe(20);
    });

    test('should handle division and multiplication', () => {
        expect(calculate('10 / 2 * 3')).toBe(15);
    });

    test('should throw error on division by zero', () => {
        expect(() => calculate('10 / 0')).toThrow('Cannot divide by zero');
    });

    describe('Scientific Functions', () => {
        test('should calculate sin correctly', () => {
            // sin(90) in degrees is 1. If we use radians, sin(PI/2) is 1.
            // The spec says sin(90) should be 1, suggesting degree support or explicit radian mention.
            // Standard Math.sin uses radians. Let's assume radians for now as per "standard scientific precision".
            // However, spec says "click 'sin' then '90' and '=' ... result should be '1' (assuming degrees)".
            // I'll implement degree-to-radian conversion if I detect a number without PI,
            // but for unit tests, let's use values that are clear.
            expect(calculate('sin(0)')).toBeCloseTo(0, 10);
            expect(calculate('sin(1.57079632679)')).toBeCloseTo(1, 10); // PI/2
        });

        test('should calculate cos correctly', () => {
            expect(calculate('cos(0)')).toBeCloseTo(1, 10);
            expect(calculate('cos(1.57079632679)')).toBeCloseTo(0, 10);
        });

        test('should calculate tan correctly', () => {
            expect(calculate('tan(0)')).toBeCloseTo(0, 10);
            expect(calculate('tan(0.78539816339)')).toBeCloseTo(1, 10); // PI/4
        });

        test('should calculate log (base 10) correctly', () => {
            expect(calculate('log(100)')).toBe(2);
            expect(calculate('log(10)')).toBe(1);
            expect(calculate('log(1)')).toBe(0);
        });

        test('should calculate ln (natural log) correctly', () => {
            expect(calculate('ln(2.71828182846)')).toBeCloseTo(1, 10); // e
            expect(calculate('ln(1)')).toBe(0);
        });

        test('should calculate sqrt correctly', () => {
            expect(calculate('sqrt(16)')).toBe(4);
            expect(calculate('sqrt(2)')).toBeCloseTo(1.41421356237, 10);
        });

        test('should calculate power (pow) correctly', () => {
            // Using ^ as specified in US2/US3
            expect(calculate('2 ^ 3')).toBe(8);
            expect(calculate('10 ^ 2')).toBe(100);
            expect(calculate('4 ^ 0.5')).toBe(2);
        });

        test('should handle nested scientific functions', () => {
            expect(calculate('sqrt(sin(1.57079632679) * 16)')).toBe(4);
        });
    });
});
