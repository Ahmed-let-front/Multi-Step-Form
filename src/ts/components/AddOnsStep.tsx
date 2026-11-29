import iconCheckmark from '/src/assets/images/icon-checkmark.svg';

import type {
  AddOnId,
  AddOnItem,
  AddOns,
  AddOnSelection,
  FormStepProps,
} from '../types';
import type { SyntheticEvent } from 'react';
import Footer from './FooterBtns';
import { useEffect } from 'react';

const addons = [
  {
    id: 'online-service',
    name: 'Online service',
    desc: 'Access to multiplayer games',
    price: 1,
  },
  {
    id: 'larger-storage',
    name: 'Larger storage',
    desc: 'Extra 1TB of cloud save',
    price: 2,
  },
  {
    id: 'customizable-profile',
    name: 'Customizable profile',
    desc: 'Custom theme on your profile',
    price: 2,
  },
] as const;

const AddOnsStep = ({
  onChangeActiveStep,
  activeStep,
  personalPayload,
  onChangePersonalPayLoad,
}: FormStepProps) => {
  const isMonthly = personalPayload.planSelected.billingCycle === 'Monthly';
  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    onChangeActiveStep(activeStep + 1);
  };
  const billingCycle = personalPayload.planSelected.billingCycle;
  useEffect(() => {
    const updatedEntries: [AddOnId, AddOnItem][] = Object.entries(
      personalPayload.addOns.addOnSelection,
    ).map(([id, item]) => {
      const typedId = id as AddOnId;
      const currBase =
        addons.find(addon => addon.id === typedId)?.price ?? item.price;
      const price = isMonthly ? currBase : currBase * 10;
      return [typedId, { ...item, price }];
    });

    const newAddOnsSelection = Object.fromEntries(
      updatedEntries,
    ) as AddOnSelection;

    const newTotalAddOns = Object.values(newAddOnsSelection)
      .filter(item => item.isChecked)
      .reduce((acc, curr) => acc + curr.price, 0);

    onChangePersonalPayLoad({
      ...personalPayload,
      addOns: {
        total: newTotalAddOns,
        addOnSelection: newAddOnsSelection,
      },
    });
  }, [billingCycle]);
  const handleChangeAddOns = (addOnId: AddOnId) => {
    const currentItem = personalPayload.addOns.addOnSelection[addOnId];
    if (!currentItem) return;
    const newSelectedAdd: AddOnItem = {
      ...currentItem,
      isChecked: !currentItem.isChecked,
    };
    const addOnSelection: AddOnSelection = {
      ...personalPayload.addOns.addOnSelection,
      [addOnId]: newSelectedAdd,
    };
    const total = Object.values(addOnSelection)
      .filter(item => item.isChecked)
      .reduce((sum, item) => sum + item.price, 0);
    const addOns: AddOns = { addOnSelection, total: total };
    onChangePersonalPayLoad({
      ...personalPayload,
      addOns,
    });
  };
  return (
    <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
      <div className="step">
        <div>
          <h2 className="step-title">Pick add-ons</h2>
          <p className="step-text">
            Add-ons help enhance your gaming experience.
          </p>

          <div className="mt-[3.2rem] flex flex-col gap-[1.2rem]">
            {addons.map(addon => {
              const isChecked =
                personalPayload.addOns.addOnSelection[addon.id].isChecked;
              return (
                <div key={addon.id} className="group">
                  <input
                    type="checkbox"
                    name="addons"
                    id={addon.id}
                    value={addon.id}
                    checked={isChecked}
                    onChange={() => handleChangeAddOns(addon.id)}
                    className="sr-only"
                  />
                  <label className="addon-card " htmlFor={addon.id}>
                    <div className="flex items-center gap-[1.6rem]">
                      <span className="checkbox">
                        {isChecked && (
                          <img
                            src={iconCheckmark}
                            alt=""
                            aria-hidden="true"
                            className="size-[1.2rem]"
                          />
                        )}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[1.4rem] font-medium text-blue-950 lg:text-[1.6rem]">
                          {addon.name}
                        </span>
                        <p className="text-[1.2rem] text-grey-500 lg:text-[1.4rem]">
                          {addon.desc}
                        </p>
                      </div>
                    </div>
                    <span className="text-[1.2rem] text-purple-600 lg:text-[1.4rem]">
                      {isMonthly
                        ? `$${addon.price}/m`
                        : `$${addon.price * 10}/yr`}
                    </span>
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Footer onChangeActiveStep={onChangeActiveStep} activeStep={activeStep} />
    </form>
  );
};

export default AddOnsStep;
