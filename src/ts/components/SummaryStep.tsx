import type { SyntheticEvent } from 'react';
import { type FormStepProps } from '../types';
import Footer from './FooterBtns';
import { TOTAL_PRICE_START_STEP } from '../config';
const SummaryStep = ({
  onChangeActiveStep,
  activeStep,
  personalPayload,
}: FormStepProps) => {
  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    onChangeActiveStep(activeStep + 1);
  };
  const perWhat = personalPayload.planSelected.billingCycle;
  const isMonthly = perWhat === 'Monthly';
  const billingLabel = isMonthly ? 'Mo' : 'Yr';
  const total =
    personalPayload.planSelected.price + personalPayload.addOns.total;
  const selectedAddOns = Object.values(
    personalPayload.addOns.addOnSelection,
  ).filter(item => item.isChecked);
  return (
    <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
      <div className="step">
        <div>
          <h2 className="step-title">Finishing up</h2>
          <p className="step-text">
            Double-check everything looks OK before confirming.
          </p>

          <div className="summary-box mt-[3.2rem]">
            <div className="summary-row">
              <div className="flex flex-col">
                <span className="text-[1.6rem] font-medium text-blue-950">
                  {personalPayload.planSelected.plan} ({perWhat})
                </span>
                <button
                  type="button"
                  className="w-fit text-[1.4rem] text-grey-500 underline underline-offset-4 hover:text-purple-600 cursor-pointer"
                  onClick={() => onChangeActiveStep(TOTAL_PRICE_START_STEP)}
                >
                  Change
                </button>
              </div>
              <span className="text-[1.6rem] font-bold text-blue-950">
                +${personalPayload.planSelected.price}/{billingLabel}
              </span>
            </div>

            <div className="my-[1.6rem] h-px bg-grey-500/30" />

            <div className="flex flex-col gap-[1.2rem]">
              {selectedAddOns.map(addon => (
                <div key={addon.name} className="summary-row">
                  <span className="text-[1.4rem] text-grey-500">
                    {addon.name}
                  </span>
                  <span className="text-[1.4rem] text-blue-950">
                    +${addon.price}/{billingLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="summary-row mt-[2.4rem] px-[2.4rem]">
            <span className="text-[1.4rem] text-grey-500">
              Total (per {perWhat})
            </span>
            <span className="text-[2rem] font-bold text-purple-600">
              +${total}/{billingLabel}
            </span>
          </div>
        </div>
      </div>

      <Footer
        nextLabel="Confirm"
        onChangeActiveStep={onChangeActiveStep}
        activeStep={activeStep}
      />
    </form>
  );
};

export default SummaryStep;
