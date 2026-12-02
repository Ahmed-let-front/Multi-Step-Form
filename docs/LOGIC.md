# Logic Flow Documentation

## 1. Business & State Logic Flowchart

```mermaid
%%{init: {
  'theme': 'base',
  'flowchart': {
    'curve': 'basis',
    'nodeSpacing': 70,
    'rankSpacing': 80,
    'padding': 30,
    'htmlLabels': true
  },
  'themeVariables': {
    'fontSize': '30px',
    'fontFamily': 'Inter, system-ui, -apple-system, sans-serif',
    'lineColor': '#64748b'
  }
}}%%
flowchart TB
    classDef StateNode fill:#e1f5fe,stroke:#01579b,stroke-width:2px,color:#0c4a6e;
    classDef AppStepNode fill:#ede9fe,stroke:#5b21b6,stroke-width:2.5px,color:#2e1065;
    classDef StepFlow fill:#fff9c4,stroke:#fbc02d,stroke-width:2px,color:#713f12;
    classDef DecisionNode fill:#fce4ec,stroke:#880e4f,stroke-width:2px,color:#831843;
    classDef CalcAction fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px,color:#14532d;
    classDef StepBox fill:transparent,stroke:#94a3b8,stroke-width:1.5px,stroke-dasharray:5 5,color:#334155;

    subgraph BoxStep1 ["Step 1"]
        direction TB
        Start(["Init: activeStep = 1<br/>personalPayload = defaults"]):::StateNode
        Step1(["Step 1: PersonalInfoStep"]):::StepFlow
        Validate{"Valid Info?"}:::DecisionNode
        App_UpdateStep{{"App: activeStep = 2"}}:::AppStepNode

        Start --> Step1 --> Validate
        Validate -->|No| Step1
        Validate -->|Yes| App_UpdateStep
    end

    subgraph BoxStep2 ["Step 2"]
        direction TB
        Step2(["Step 2: SelectPlanStep"]):::StepFlow
        CalcPlan(["Calc from basePrice<br/>JSX: × 10 if Yearly"]):::CalcAction
        UpdatePlan(["App: Set planSelected"]):::StateNode
        App_UpdateStep3{{"App: activeStep = 3"}}:::AppStepNode

        Step2 --> CalcPlan --> UpdatePlan --> Step2
        Step2 -->|Next| App_UpdateStep3
    end

    subgraph BoxStep3 ["Step 3"]
        direction TB
        Step3(["Step 3: AddOnsStep"]):::StepFlow
        Effect{"Effect: billingCycle<br/>Changed?"}:::DecisionNode
        RecalcAddOns(["Sync from basePrice<br/>JSX: × 10 if Yearly"]):::CalcAction
        UpdateAddOns(["App: Set personalPayload"]):::StateNode
        App_UpdateStep4{{"App: activeStep = 4"}}:::AppStepNode

        Step3 --> Effect
        Effect -->|Yes| RecalcAddOns
        RecalcAddOns --> UpdateAddOns --> Step3
        Step3 -->|Next| App_UpdateStep4
    end

    subgraph BoxStep4 ["Step 4 and Step 5"]
        direction TB
        Step4(["Step 4: SummaryStep"]):::StepFlow
        ReadData(["Read personalPayload:<br/>planSelected + addOns + cycle"]):::StateNode
        CalcTotal(["Calc: Total = Plan + AddOns"]):::CalcAction
        App_UpdateStep2{{"App: activeStep = 2"}}:::AppStepNode
        App_UpdateStep5{{"App: activeStep = 5"}}:::AppStepNode
        Step5(["Step 5: ThankYouStep"]):::StepFlow

        Step4 --> ReadData --> CalcTotal --> Step4
        Step4 -->|Change| App_UpdateStep2
        Step4 -->|Confirm| App_UpdateStep5 --> Step5
    end

    App_UpdateStep --> Step2
    App_UpdateStep3 --> Step3
    App_UpdateStep4 --> Step4
    App_UpdateStep2 -->|Re-select| Step2

    class BoxStep1,BoxStep2,BoxStep3,BoxStep4 StepBox
```

## 2. Step-by-Step Execution & Data Logic

### Initialization

- **State**: `activeStep` starts at `1`. `personalPayload` is initialized with default values (`Arcade`, `Monthly`, `9` price, and default add-ons).

### Step 1: PersonalInfoStep

- **Validation**: `validateName` (min 3 chars after trimming), `validateEmail` (manual checks: not empty, no spaces, a single `@`, valid domain), `validatePhone` (only `+`, spaces and numbers, length 7-15 digits).
- **Flow**: On `onSubmit`, all validators run and every error is shown at once. If all pass, `onChangeActiveStep(2)` is called.

### Step 2: SelectPlanStep

- **Logic**:
  - Uses `basePrice` as the stable reference so toggling `billingCycle` does not mutate base values or cause drift.
  - Display in JSX multiplies by `10` when `Yearly` is active while keeping underlying values clean across repeated toggles.
  - `handleChangePlanSelected` updates the plan name and price, lifting state via `onChangePlanSelected(newPlanSelected)`.

### Step 3: AddOnsStep

- **Logic**:
  - `useEffect` monitors `billingCycle` and syncs add-on state from `basePrice`, while JSX renders `* 10` for `Yearly` without altering values on repeated toggles.
  - `handleChangeAddOns`: Toggles `isChecked`, then iterates through all add-ons to recalculate `total` price.
  - `personalPayload` is updated via `onChangePersonalPayLoad`.

### Step 4: SummaryStep

- **Logic**:
  - Derives `billingLabel` (`Mo` or `Yr`).
  - **Total Formula**: `personalPayload.planSelected.price + personalPayload.addOns.total`.
  - **"Change" Button**: Sets `activeStep` to `2` (imported as `TOTAL_PRICE_START_STEP`), allowing users to re-select plans.
  - **Confirm**: Sets `activeStep` to `5`, rendering `ThankYouStep`.

### Step 5: ThankYouStep

- **Logic**: Final screen shown after confirming. It only displays a confirmation message and has no navigation controls.
