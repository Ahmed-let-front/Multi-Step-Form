# Architecture and Logic Flowchart

## 1. Component & File Architecture

```mermaid
%%{init: {'theme': 'base', 'flowchart': {'curve': 'basis', 'nodeSpacing': 50, 'rankSpacing': 65}}}%%
graph TD
    App[App.tsx] --> Sidebar[Sidebar.tsx]
    App --> PIS[PersonalInfoStep.tsx]
    App --> SPS[SelectPlanStep.tsx]
    App --> AOS[AddOnsStep.tsx]
    App --> SS[SummaryStep.tsx]
    App --> TYS[ThankYouStep.tsx]
    
    SPS --> Footer[FooterBtns.tsx]
    AOS --> Footer
    SS --> Footer
    PIS --> Footer
    
    subgraph StateManagement [State Management]
        App
    end
    
    subgraph Components [Components]
        Sidebar
        PIS
        SPS
        AOS
        SS
        TYS
        Footer
    end
```

## 2. State & Business Logic Flowchart

```mermaid
%%{init: {'theme': 'base', 'flowchart': {'curve': 'basis', 'nodeSpacing': 50, 'rankSpacing': 65}}}%%
graph TD
    subgraph AppState [Central App State]
        ActiveStep[activeStep]
        PersonalPayload[personalPayload]
    end

    App -->|passes| ActiveStep
    App -->|passes| PersonalPayload

    PIS -->|onChangeActiveStep| App
    SPS -->|onChangeActiveStep| App
    SPS -->|onChangePlanSelected| App
    AOS -->|onChangeActiveStep| App
    AOS -->|onChangePersonalPayLoad| App
    SS -->|onChangeActiveStep| App
    
    SPS -->|calculates price| SPS
    AOS -->|calculates price| AOS
    
    App -->|updates| PersonalPayload
    App -->|updates| ActiveStep

    style AppState fill:#f9f,stroke:#333,stroke-width:2px
```
