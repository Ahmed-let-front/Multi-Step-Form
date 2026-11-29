# Logic Flow Documentation

## 1. Business & State Logic Flowchart

```mermaid
%%{init: {'theme': 'base', 'flowchart': {'curve': 'basis', 'nodeSpacing': 45, 'rankSpacing': 60}}}%%
graph TD
    classDef StateNode fill:#e1f5fe,stroke:#01579b,stroke-width:2px;
    classDef StepFlow fill:#fff9c4,stroke:#fbc02d,stroke-width:2px;
    classDef DecisionNode fill:#fce4ec,stroke:#880e4f,stroke-width:2px;
    classDef CalcAction fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px;

    Start["Init: activeStep=1, personalPayload={...}"]:::StateNode
    
    Start --> Step1["Step 1: PersonalInfoStep"]:::StepFlow
    Step1 --> Validate{{"Valid Info?"}}:::DecisionNode
    Validate -->|No| Step1
    Validate -->|Yes| App_UpdateStep["App: activeStep=2"]:::StateNode
    
    App_UpdateStep --> Step2["Step 2: SelectPlanStep"]:::StepFlow
    Step2 --> CalcPlan["Calc: Price = Base * 10 if Yearly"]:::CalcAction
    CalcPlan --> UpdatePlan["App: Set planSelected"]:::StateNode
    UpdatePlan --> Step2
    
    Step2 -->|Next| App_UpdateStep3["App: activeStep=3"]:::StateNode
    App_UpdateStep3 --> Step3["Step 3: AddOnsStep"]:::StepFlow
    Step3 --> Effect{"Effect: billingCycle Changed?"}:::DecisionNode
    Effect -->|Yes| RecalcAddOns["Recalc Add-ons: price * 10 if Yearly"]:::CalcAction
    RecalcAddOns --> UpdateAddOns["App: Set personalPayload"]:::StateNode
    UpdateAddOns --> Step3
    Step3 -->|Next| App_UpdateStep4["App: activeStep=4"]:::StateNode
    
    App_UpdateStep4 --> Step4["Step 4: SummaryStep"]:::StepFlow
    Step4 --> CalcTotal["Calc: Total = Plan + AddOns"]:::CalcAction
    CalcTotal --> Step4
    Step4 -->|Confirm| App_UpdateStep5["App: activeStep=5"]:::StateNode
    App_UpdateStep5 --> Step5["Step 5: ThankYouStep"]:::StepFlow
    
    Step4 -->|Change| App_UpdateStep2["App: activeStep=2"]:::StateNode
    App_UpdateStep2 --> Step2
```

## 2. Step-by-Step Execution & Data Logic

### Initialization
- **State**: `activeStep` starts at `1`. `personalPayload` is initialized with default values (`Arcade`, `Monthly`, `9` price, and default add-ons).

### Step 1: PersonalInfoStep
- **Validation**: `validateName` (min 3 chars), `validateEmail` (regex-like check), `validatePhone` (only `+` and numbers, length 7-15 digits).
- **Flow**: On `onSubmit`, validation runs. If valid, `onChangeActiveStep(2)` is called.

### Step 2: SelectPlanStep
- **Logic**:
  - `billingCycle` toggling calculates the new price: `isMonthly ? base : base * 10`.
  - `handleChangePlanSelected` updates the plan name and price.
  - State is lifted via `onChangePlanSelected(newPlanSelected)`.

### Step 3: AddOnsStep
- **Logic**:
  - `useEffect` monitors `billingCycle`. If it changes, existing add-on prices are recalculated (`* 10` for `Yearly`).
  - `handleChangeAddOns`: Toggles `isChecked`, then iterates through all add-ons to recalculate `total` price.
  - `personalPayload` is updated via `onChangePersonalPayLoad`.

### Step 4: SummaryStep
- **Logic**: 
  - Derives `billingLabel` (`Mo` or `Yr`).
  - **Total Formula**: `personalPayload.planSelected.price + personalPayload.addOns.total`.
  - **"Change" Button**: Sets `activeStep` to `2` (imported as `TOTAL_PRICE_START_STEP`), allowing users to re-select plans.
  - **Confirm**: Sets `activeStep` to `5`, rendering `ThankYouStep`.
