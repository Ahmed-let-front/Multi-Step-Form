type FieldId = 'name' | 'email' | 'phone';
export type BillingCycle = 'Monthly' | 'Yearly';
export type PlanName = 'Arcade' | 'Advanced' | 'Pro';
export type AddOnId =
  | 'online-service'
  | 'larger-storage'
  | 'customizable-profile';
export type AddOnName =
  | 'Online service'
  | 'Larger storage'
  | 'Customizable profile';

export interface FooterBtnsProps {
  nextLabel?: string;
  activeStep: number;
  onChangeActiveStep: (step: number) => void;
}

export interface SidebarProps {
  activeStep: number;
}

export interface FieldConfig {
  id: FieldId;
  label: string;
  type: 'text' | 'email' | 'tel';
  placeholder: string;
  autoComplete: string;
}

export interface PersonalInfoFormData {
  name: string;
  email: string;
  phone: string;
}

export type AddOnSelection = {
  [K in AddOnId]: {
    name: AddOnName;
    isChecked: boolean;
    price: number;
  };
};

export interface AddOnItem {
  name: AddOnName;
  isChecked: boolean;
  price: number;
}

export interface PlanSelected {
  billingCycle: BillingCycle;
  plan: PlanName;
  price: number;
}

export interface AddOns {
  total: number;
  addOnSelection: AddOnSelection;
}

export interface MultiStepFormData {
  planSelected: PlanSelected;
  addOns: AddOns;
}

export interface StepSetterProps {
  activeStep: number;
  onChangeActiveStep: (step: number) => void;
}

export interface FormStepProps extends StepSetterProps {
  personalPayload: MultiStepFormData;
  onChangePersonalPayLoad(pram: MultiStepFormData): void;
}

export interface SelectPlanStepProps extends StepSetterProps {
  planSelected: PlanSelected;
  onChangePlanSelected(pram: PlanSelected): void;
}
