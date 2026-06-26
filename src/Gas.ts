export class Gas {
  constructor(
    public specificgravity: number,
    public co2_molefraction: number,
    public n2_molefraction: number,
    public h2s_molefraction: number
  ) {}

  getPseudocriticalProperties(): { p_pc: number; t_pc: number } {
    const corr_sg = (this.specificgravity - 0.9672*n2_molefraction - 0.0063*h2s_molefraction) / (1 - 0.9672*n2_molefraction - 0.0063*h2s_molefraction);
    return { p_pc, t_pc };
  }
}
