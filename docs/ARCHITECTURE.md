# Component & File Architecture

```mermaid
%%{init: {'theme': 'base', 'flowchart': {'curve': 'basis', 'nodeSpacing': 40, 'rankSpacing': 65}}}%%
flowchart LR
    subgraph StateManagement ["State Management"]
        App("App.tsx<br/>Root & Central State")
    end

    subgraph Components ["UI & Step Components"]
        Sidebar("Sidebar.tsx")
        PIS("PersonalInfoStep.tsx")
        SPS("SelectPlanStep.tsx")
        AOS("AddOnsStep.tsx")
        SS("SummaryStep.tsx")
        TYS("ThankYouStep.tsx")
        Footer("FooterBtns.tsx")
    end

    App --> Sidebar
    App --> PIS
    App --> SPS
    App --> AOS
    App --> SS
    App --> TYS

    SPS --> Footer
    AOS --> Footer
    SS --> Footer

    classDef rootStyle fill:#eef2ff,stroke:#818cf8,color:#312e81,stroke-width:2px
    classDef personalStyle fill:#f0fdfa,stroke:#2dd4bf,color:#134e4a,stroke-width:2px
    classDef planStyle fill:#f5f3ff,stroke:#a78bfa,color:#4c1d95,stroke-width:2px
    classDef addonsStyle fill:#fff7ed,stroke:#fb923c,color:#7c2d12,stroke-width:2px
    classDef summaryStyle fill:#ecfeff,stroke:#22d3ee,color:#164e63,stroke-width:2px
    classDef successStyle fill:#f0fdf4,stroke:#4ade80,color:#14532d,stroke-width:2px
    classDef uiStyle fill:#fdf4ff,stroke:#e879f9,color:#701a75,stroke-width:2px
    classDef groupStyle fill:#fafafa,stroke:#d4d4d8,color:#3f3f46,stroke-width:1px

    class App rootStyle
    class PIS personalStyle
    class SPS planStyle
    class AOS addonsStyle
    class SS summaryStyle
    class TYS successStyle
    class Sidebar,Footer uiStyle
    class StateManagement,Components groupStyle

    linkStyle default stroke:#94a3b8,stroke-width:2px
```
