export class BairdModel {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly subtitle: string,
    public readonly status: string,
    public readonly owner: string,
    public readonly nextGate: string,
    public readonly lastUpdated: Date,
  ) {}
}
