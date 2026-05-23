import { DomainError } from './domain-error';

export class Postcode {
  private constructor(readonly value: string) {}

  static parse(input: string): Postcode {
    const value = input.trim();

    if (!/^\d{4}$/.test(value)) {
      throw new DomainError(
        'invalid_postcode',
        'Postcode must be four numeric digits.',
        { value },
      );
    }

    return new Postcode(value);
  }
}
