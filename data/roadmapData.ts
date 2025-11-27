import { Stage } from '../types';

export const roadmapData: Stage[] = [
  {
    id: 0,
    title: "预备技能",
    duration: "1～2周",
    goal: "深度学习基础补齐",
    description: "夯实深度学习基础，特别是Vision Transformer的架构理解，为后续理解Transformer打下基础。",
    skills: ["PyTorch", "ViT Architecture", "CIFAR-10 Training"],
    papers: ["An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale"],
    projects: [
      {
        id: "p0-vit",
        title: "手写ViT从零训练CIFAR-10",
        description: "不使用现有库的高级API，手动实现Multi-head Attention和Patch Embedding。要求达到92%+准确率。",
        isEssential: true,
        tools: ["PyTorch", "Einsum"],
        link: "https://github.com/google-research/vision_transformer"
      }
    ]
  },
  {
    id: 1,
    title: "Transformer原理解析与从零实现",
    duration: "1.5～2个月",
    goal: "彻底吃透Transformer所有细节，能手推所有公式",
    description: "从微观层面理解Self-Attention，从代码层面复现GPT和BERT的核心架构。",
    skills: ["Self-Attention", "Positional Encoding", "Masked Language Modeling", "Causal Language Modeling"],
    papers: [
      "Attention is All You Need",
      "BERT: Pre-training of Deep Bidirectional Transformers",
      "GPT-2, LLaMA 1/2/3 Papers"
    ],
    projects: [
      {
        id: "p1-nanogpt",
        title: "从零实现nanoGPT",
        description: "跟随Andrej Karpathy课程，训练莎士比亚文本生成模型。",
        isEssential: true,
        link: "https://github.com/karpathy/nanoGPT"
      },
      {
        id: "p1-bert",
        title: "从零实现BERT",
        description: "参考The Annotated BERT，复现BERT架构。",
        isEssential: true,
        link: "https://nlp.seas.harvard.edu/2018/04/03/attention.html"
      },
      {
        id: "p1-alphafold",
        title: "AlphaFold2简化版复现",
        description: "用Transformer复现DeepMind的AlphaFold2蛋白质结构预测简化版（只需主干）。",
        isEssential: false
      }
    ]
  },
  {
    id: 2,
    title: "大模型预训练全流程实战",
    duration: "3～4个月",
    goal: "掌握从数据处理到千亿模型预训练的全链路",
    description: "深入分布式训练底层，掌握数据并行、模型并行和流水线并行。",
    skills: ["DeepSpeed", "Megatron-LM", "ZeRO-3", "FlashAttention-2", "3D Parallelism"],
    papers: ["Megatron-LM Paper", "ZeRO Paper", "FlashAttention Paper"],
    projects: [
      {
        id: "p2-pretrain",
        title: "预训练1.3B/3B/7B中文LLaMA",
        description: "使用RedPajama/Belle开源数据。工具链：DeepSpeed + Megatron-LM + Lit-GPT / OpenLMLab MOSS。",
        isEssential: true
      },
      {
        id: "p2-script",
        title: "编写完整分布式训练脚本",
        description: "支持FlashAttention-2, ZeRO-3, 3D并行（DP+TP+PP）, FSDP/QLoRA。",
        isEssential: true
      },
      {
        id: "p2-eval",
        title: "跑通C-Eval/CMMLU测试",
        description: "使用自己的7B模型进行基准测试。",
        isEssential: true
      }
    ]
  },
  {
    id: 3,
    title: "指令微调(SFT)与人类对齐",
    duration: "2～3个月",
    goal: "让模型“听话”",
    description: "学习如何将预训练模型转化为对话助手，并使其符合人类价值观。",
    skills: ["SFT", "RLHF", "DPO/IPO/KTO", "QLoRA", "Data Generation"],
    papers: ["Training language models to follow instructions with human feedback", "QLoRA", "DPO"],
    projects: [
      {
        id: "p3-sft",
        title: "指令微调实战",
        description: "用Alpaca/Stanford-Alpaca中文版数据，做全量微调。",
        isEssential: true
      },
      {
        id: "p3-qlora",
        title: "单卡4090微调LLaMA-7B/13B",
        description: "必须跑通QLoRA流程，理解PEFT技术。",
        isEssential: true
      },
      {
        id: "p3-dataset",
        title: "构建高质量中文指令集",
        description: "用ShareGPT/UltraChat/Belle等数据，自建≥50万条数据。",
        isEssential: true
      },
      {
        id: "p3-align",
        title: "DPO/RLHF对齐实验",
        description: "用DPO/IPO/KTO做对齐实验，对比RLHF效果。",
        isEssential: true
      }
    ]
  },
  {
    id: 4,
    title: "高级能力增强",
    duration: "3～4个月",
    goal: "具备长文本、工具调用、MoE、推理加速等前沿能力",
    description: "探索大模型的前沿应用场景和架构优化。",
    skills: ["RoPE Scaling", "Agents", "MoE", "vLLM", "TensorRT-LLM"],
    papers: ["RoPE", "ToolLLaMA", "Mixture-of-Experts", "vLLM"],
    projects: [
      {
        id: "p4-longctx",
        title: "长文本扩展",
        description: "用YaRN/RoPE Scaling把LLaMA扩展到32k/128k上下文。",
        isEssential: true
      },
      {
        id: "p4-agent",
        title: "Agent & Tool Use",
        description: "复现ToolLLaMA/ToolBench，用自己的模型做工具调用。",
        isEssential: true
      },
      {
        id: "p4-moe",
        title: "8x7B MoE模型训练",
        description: "用DeepSpeed-MoE或OpenMoE从头训练一个MoE模型。",
        isEssential: true
      },
      {
        id: "p4-infer",
        title: "推理加速部署",
        description: "用vLLM部署PagedAttention服务；用TensorRT-LLM加速LLaMA-7B。",
        isEssential: true
      }
    ]
  },
  {
    id: 5,
    title: "大模型评测与安全",
    duration: "1～2个月",
    goal: "学会科学评测模型，知道如何防御攻击",
    description: "建立完整的模型评估体系，并研究对抗攻击与防御。",
    skills: ["Eval Harness", "Adversarial Attack", "Prompt Injection Defense"],
    papers: ["MMLU", "AdvGLUE"],
    projects: [
      {
        id: "p5-platform",
        title: "搭建评测平台",
        description: "支持MMLU、CMMLU、GSM8K、HumanEval、BBH、LongBench。",
        isEssential: true
      },
      {
        id: "p5-attack",
        title: "对抗样本攻击",
        description: "用AdvGLUE/AdvInstruction做对抗样本攻击自己的模型。",
        isEssential: true
      },
      {
        id: "p5-defense",
        title: "防御方法实现",
        description: "实现System Prompt防御、Self-Reminder、SmoothLLM等防御方法。",
        isEssential: false
      }
    ]
  },
  {
    id: 6,
    title: "前沿研究复现与创新",
    duration: "6个月～长期",
    goal: "发顶会论文 / 拿到大厂大模型岗",
    description: "紧跟2024-2025年最新技术趋势，进行复现和改进。",
    skills: ["Research", "Paper Writing", "New Architectures (Mamba/RWKV)"],
    papers: ["Mamba", "DeepSeek-V2", "Ring Attention"],
    projects: [
      {
        id: "p6-sota",
        title: "SOTA模型复现",
        description: "复现LLaMA 3 / Qwen2 / DeepSeek-V2 关键技术。",
        isEssential: true
      },
      {
        id: "p6-non-transformer",
        title: "非Transformer架构研究",
        description: "复现Mamba / RWKV / Griffin等架构。",
        isEssential: true
      },
      {
        id: "p6-innovation",
        title: "新架构设计",
        description: "设计如Hyena、S4、Liquid Foundation Models等方向的新架构。",
        isEssential: false
      }
    ]
  }
];