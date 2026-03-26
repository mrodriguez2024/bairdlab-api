export class WorkProduct {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly type: string,
    public readonly href: string,
    public readonly summary: string,
    public readonly updatedAt: Date,
  ) {}
}
