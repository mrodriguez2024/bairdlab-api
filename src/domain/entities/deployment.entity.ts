export class Deployment {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly category: string,
    public readonly status: string,
    public readonly endpoint: string,
    public readonly summary: string,
  ) {}
}
