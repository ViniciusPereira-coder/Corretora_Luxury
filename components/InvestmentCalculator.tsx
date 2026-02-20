"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";

export default function InvestmentCalculator() {
  const [propertyValue, setPropertyValue] = useState<string>("15000000");
  const [downPayment, setDownPayment] = useState<string>("30");
  const [years, setYears] = useState<string>("20");
  const [interestRate] = useState<number>(10); // Taxa de juros anual fixa

  const calculateInvestment = () => {
    const value = Math.max(parseFloat(propertyValue) || 0, 0);
    const down = Math.min(Math.max(parseFloat(downPayment) || 0, 0), 100);
    const period = Math.max(parseFloat(years) || 1, 1);

    if (value === 0) {
      return {
        monthlyPayment: "0",
        downPaymentAmount: "0",
        loanAmount: "0",
        appreciation: "0",
        roi: "0",
        futureValue: "0",
      };
    }

    const downPaymentAmount = (value * down) / 100;
    const loanAmount = value - downPaymentAmount;

    // Cálculo da parcela usando Price (Sistema Francês)
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = period * 12;
    const monthlyPayment =
      monthlyRate === 0
        ? loanAmount / numberOfPayments
        : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
          (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    // Valorização estimada (12.5% ao ano)
    const appreciationRate = 0.125;
    const futureValue = value * Math.pow(1 + appreciationRate, 5);
    const appreciation = ((futureValue - value) / value) * 100;

    // ROI em 5 anos
    const totalInvested = downPaymentAmount + (monthlyPayment * Math.min(60, numberOfPayments));
    const roi = totalInvested > 0 ? ((futureValue - totalInvested) / totalInvested) * 100 : 0;

    return {
      monthlyPayment: monthlyPayment.toFixed(2),
      downPaymentAmount: downPaymentAmount.toFixed(2),
      loanAmount: loanAmount.toFixed(2),
      appreciation: appreciation.toFixed(1),
      roi: roi.toFixed(1),
      futureValue: futureValue.toFixed(2),
    };
  };

  const results = calculateInvestment();

  const formatCurrency = (value: string) => {
    const num = parseFloat(value);
    if (!Number.isFinite(num)) {
      return "R$ 0";
    }

    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <Card className="border-border/40 bg-card">
      <CardContent className="p-6">
        <div className="space-y-6">
          <div>
            <Label htmlFor="invest-amount">Valor do Imóvel</Label>
            <Input
              id="invest-amount"
              type="text"
              value={formatCurrency(propertyValue)}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                setPropertyValue(value);
              }}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="down-payment">Entrada (%)</Label>
            <div className="mt-2 flex items-center gap-4">
              <Input
                id="down-payment"
                type="range"
                min="10"
                max="100"
                value={downPayment}
                onChange={(e) => setDownPayment(e.target.value)}
                className="flex-1"
              />
              <span className="w-16 text-right font-semibold">{downPayment}%</span>
            </div>
          </div>
          <div>
            <Label htmlFor="years">Prazo (anos)</Label>
            <div className="mt-2 flex items-center gap-4">
              <Input
                id="years"
                type="range"
                min="5"
                max="30"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                className="flex-1"
              />
              <span className="w-16 text-right font-semibold">{years} anos</span>
            </div>
          </div>
          <Button className="w-full bg-gradient-to-r from-[#C9A96E] to-[#8B7355] text-white hover:opacity-90">
            <TrendingUp className="mr-2 h-4 w-4" />
            Calcular Investimento
          </Button>
        </div>

        {/* Results Preview */}
        <div className="mt-6 space-y-3 border-t border-border pt-6">
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Entrada</span>
            <span className="font-semibold">{formatCurrency(results.downPaymentAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Valor Financiado</span>
            <span className="font-semibold">{formatCurrency(results.loanAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Parcela Mensal</span>
            <span className="font-semibold text-[#C9A96E]">{formatCurrency(results.monthlyPayment)}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-3">
            <span className="text-sm text-muted-foreground">Valorização em 5 anos</span>
            <span className="font-semibold text-green-500">+{results.appreciation}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Valor Futuro</span>
            <span className="font-semibold text-green-500">{formatCurrency(results.futureValue)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">ROI em 5 anos</span>
            <span className="font-semibold text-green-500">+{results.roi}%</span>
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-muted/50 p-4">
          <p className="text-xs text-muted-foreground">
            * Cálculos baseados em taxa de juros de {interestRate}% ao ano e valorização estimada de 12.5% ao ano.
            Valores aproximados para fins ilustrativos.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
