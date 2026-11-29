import iconArcade from '/src/assets/images/icon-arcade.svg';
import iconAdvanced from '/src/assets/images/icon-advanced.svg';
import iconPro from '/src/assets/images/icon-pro.svg';

import Footer from './FooterBtns';

import {
  type PlanName,
  type PlanSelected,
  type SelectPlanStepProps,
} from '../types';
import { type SyntheticEvent } from 'react';

const plans = [
  { name: 'Arcade', price: 9, icon: iconArcade },
  { name: 'Advanced', price: 12, icon: iconAdvanced },
  { name: 'Pro', price: 15, icon: iconPro },
] as const;

const SelectPlanStep = ({
  onChangeActiveStep,
  activeStep,
  planSelected,
  onChangePlanSelected,
}: SelectPlanStepProps) => {
  const isMonthly = planSelected.billingCycle === 'Monthly';
  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    onChangeActiveStep(activeStep + 1);
  };
  const handleChangePlanSelected = (planName: PlanName) => {
    const returnPlanSelected = plans.find(plan => plan.name === planName);
    if (!returnPlanSelected) return;
    const { price, name } = returnPlanSelected;
    const newPlanSelected: PlanSelected = {
      price: getPlanPrice(isMonthly, price),
      plan: name,
      billingCycle: planSelected.billingCycle,
    };
    onChangePlanSelected(newPlanSelected);
  };
  const getPlanPrice = (isMonthly: boolean, baseMonthlyPrice: number) => {
    return isMonthly ? baseMonthlyPrice : baseMonthlyPrice * 10;
  };
  const handleChangeBillingCycle = (isMonthly: boolean) => {
    const currBasePrice = plans.find(p => p.name === planSelected.plan)?.price;
    if (!currBasePrice) return;
    const newPlanSelected: PlanSelected = {
      plan: planSelected.plan,
      price: getPlanPrice(isMonthly, currBasePrice),
      billingCycle: isMonthly ? 'Monthly' : 'Yearly',
    };
    onChangePlanSelected(newPlanSelected);
  };
  return (
    <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
      <div className="step">
        <div>
          <h2 className="step-title">Select your plan</h2>
          <p className="step-text">
            You have the option of monthly or yearly billing.
          </p>

          <div className="mt-[3.2rem] grid gap-[1.2rem] lg:grid-cols-3 lg:gap-[1.9rem]">
            {plans.map(plan => (
              <div key={plan.name}>
                <input
                  type="radio"
                  name="plan"
                  id={plan.name}
                  className="sr-only peer"
                  value={plan.name}
                  checked={planSelected.plan === plan.name}
                  onChange={() => handleChangePlanSelected(plan.name)}
                />
                <label className={`plan-card`} htmlFor={plan.name}>
                  <img
                    src={plan.icon}
                    alt=""
                    aria-hidden="true"
                    className="size-[4rem] shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="text-[1.6rem] font-medium text-blue-950">
                      {plan.name}
                    </span>
                    <span className="text-[1.4rem] text-grey-500">
                      {isMonthly
                        ? `$${plan.price}/m`
                        : `$${plan.price * 10}/yr`}
                    </span>
                    {!isMonthly && (
                      <span className="text-[1.2rem] font-medium text-blue-950">
                        2 months free
                      </span>
                    )}
                  </div>
                </label>
              </div>
            ))}
          </div>

          <div className="mt-[2.4rem] flex items-center justify-center gap-[1.6rem] rounded-[.8rem] bg-blue-50 p-[1.4rem] text-[1.4rem]">
            <span
              className={
                isMonthly ? 'font-medium text-blue-950' : 'text-gray-500'
              }
            >
              Monthly
            </span>
            <input
              type="checkbox"
              id="billing-toggle"
              className="sr-only"
              checked={planSelected.billingCycle === 'Monthly'}
              onChange={e => {
                handleChangeBillingCycle(e.target.checked);
              }}
            />
            <label htmlFor="billing-toggle">
              <span className="relative cursor-pointer block h-[2.2rem] w-[4rem] rounded-full bg-blue-950">
                <span
                  className={`absolute cursor-pointer left-[.4rem] top-[.4rem] size-[1.4rem] rounded-full bg-white ${isMonthly ? 'translate-x-0' : 'translate-x-[1.8rem]'} transition-transform duration-300`}
                />
              </span>
            </label>
            <span
              className={
                isMonthly ? 'text-gray-500' : 'font-medium text-blue-950'
              }
            >
              Yearly
            </span>
          </div>
        </div>
      </div>

      <Footer onChangeActiveStep={onChangeActiveStep} activeStep={activeStep} />
    </form>
  );
};

export default SelectPlanStep;
