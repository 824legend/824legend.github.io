---
# Leave the homepage title empty to use the site title
title: ''
summary: ''
date: 2024-09-01
type: landing

sections:
  - block: profile-intro
    id: profile
    content:
      username: me
      text: 我关注金融市场中的价格形成、证券选择与资产配置。在易方达基金、深圳证券交易所和星云至恒私募基金实习期间，我研究过交易规则如何影响市场流动性，也用历史数据检验选股信号、比较可转债的投资价值，并分析多资产组合的风险。
      research_interests:
        - topic: 市场微观结构
          detail: 从订单流、涨跌幅限制和收盘竞价研究价格形成与流动性。
        - topic: 量化投资与金融工程
          detail: 用量价信号和多因子模型选股，在回测中考虑成交限制与交易成本。
        - topic: 固定收益与资产配置
          detail: 结合估值和正股特征筛选可转债，用风险平价模型研究不同资产的风险贡献。
      button:
        text: 下载简历
        url: uploads/resume.pdf

  - block: stats
    content:
      title: 核心数据
      items:
        - statistic: "第1名"
          description: 硕士专业排名（共93人）
          sub_metric: GPA 3.88/4.00
          icon: hero/academic-cap
        - statistic: "14.90%"
          description: 多因子策略年化超额收益
          sub_metric: 沪深300成分股回测
          icon: hero/chart-bar
        - statistic: "2.62"
          description: PCA风险平价策略夏普比率
          sub_metric: 年化收益 6.29%
          icon: hero/arrow-trending-up
        - statistic: "300万+"
          description: B站视频累计播放量
          sub_metric: 视频运营与内容创作
          icon: hero/play-circle
    design:
      layout: cards
      animate: false

  - block: markdown
    content:
      title: '研究方向'
      subtitle: ''
      text: |-
        **量化研究方面**，我基于 DolphinDB 高频数据开展订单流交易策略开发与因子挖掘，构建了多资产配置的风险平价改进模型（PCA 风险平价策略年化收益 6.29%、Sharpe 2.62），并完成了可转债多因子选券框架的研究。

        **市场微观结构方面**，我在深圳证券交易所参与了 ST 股票涨跌幅限制改革效果评估、最低订单停留时间（MRT）与订单成交比（OTR）监管制度的国际比较、境内外收盘机制研究，以及融资融券交易行为与市场风险监测等课题。

        **学术研究方面**，我以第二作者在《财务管理研究》发表论文，实证检验了企业人工智能水平对非效率投资的影响。
    design:
      columns: 1

  - block: resume-experience
    content:
      username: me
    design:
      # Hugo date format
      date_format: '2006年1月'
      # Education or Experience section first?
      is_education_first: true
  - block: honors-list
    id: section-resume-awards
    content:
      title: 奖项与荣誉
      username: me
  - block: research-projects
    id: projects
    content:
      title: 科研与项目经历
  - block: collection
    id: papers
    content:
      title: 学术论文
      filters:
        folders:
          - publications
        featured_only: true
    design:
      view: article-grid
      columns: 1
  - block: collection
    content:
      title: 全部论文
      text: ''
      filters:
        folders:
          - publications
        exclude_featured: false
    design:
      view: citation
  - block: resume-skills
    content:
      title: 专业技能
      username: me
---
