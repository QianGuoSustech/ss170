(() => {
  const labels = {
    'Home': '首页',
    'Course guide': '课程说明',
    'Slides': '课件',
    'Workbooks': '练习册',
    'Assignments': '作业',
    'References': '参考文献',
    'References and readings': '参考文献与阅读',
    'Showcase': '作品展',
    'Lecture slides and resources': '课件与资源',
    'Practice workbooks': '实践练习',
    'Observation and evidence': '观察、证据与解释',
    'Platforms, circulation and labels': '平台传播与标签',
    'From research to a three-shot storyboard': '从调研到三镜头分镜',

    "Platform and heritage foundations": "平台与遗产基础",
    "What is a social platform?": "什么是社交平台？",
    "How something becomes heritage": "什么成为遗产？",
    "Who uses and shapes heritage?": "谁在使用和塑造遗产？",
    "Institutions, communities and value": "机构、社群与价值",
    "Museums, media and the visitor": "博物馆、媒介与观众",
    "Cultural industries and heritage values": "文化创意产业与遗产价值",
    "Bearers, communities and platform affordances": "传承人、社群与平台可供性",
    "Stories, routes and publics": "故事、路径与公众",
    "Festivals, ritual time and hashtag publics": "节庆、仪式时间与话题公众",
    "Heritage hotspots, check-ins and the tourist gaze": "遗产热点、打卡与游客凝视",
    "Transmedia storytelling and audience agency": "跨媒介叙事与受众能动性",
    "Interpretation and platform attention": "诠释与平台注意力",
    "From explanation to interpretation": "从解释到诠释",
    "Labels, attention and uncertainty": "标签、注意力与不确定性",
    "Signs, intentions and self-presentation": "符号、意图与自我呈现",
    "Beyond intended communication": "超出表达意图的传播",
    "Vlogs, self-presentation and ethos": "Vlog、自我呈现与 ethos",
    "Reading map": "专题阅读地图",
    "Applied studio": "应用工作坊",
    "Applied studio workbook": "应用工作坊练习",

    'Social Media and Cultural Heritage': '社交媒体与文化遗产',
    'Start here': '课程首页',
    'Study guides': '学习导读',
    'Study guide index': '导读索引',
    'Heritage, use and mediation': '遗产、使用与中介',
    'Museums, media and the uses of heritage': '博物馆、媒介与遗产之用',
    'Platforms, communities and participation': '平台、社群与参与',
    'Heritage places and storytelling': '遗产地标与叙事',
    'From explanation to interpretation': '从解释到诠释',
    'Labels, attention and uncertainty': '标签、注意力与不确定性',
    'Conscious and unconscious communication': '有意识与无意识传播',
    'Course grade and expectations': '课程总评与学习要求',
    'How heritage becomes visible': '遗产如何被看见',
    'Compare two short videos': '对照两支短视频',
    'Project and assessment': '项目与评估',
    'The two-person video project': '双人视频项目',
    'Final presentation assessment': '期末汇报评分',
    'Final presentation reviewers': '期末评审',
    'Student work': '学生作品展',
    'Resource library': '资源索引'
  };
  for (const node of document.querySelectorAll('#quarto-sidebar .menu-text, #quarto-sidebar .sidebar-title > a, #quarto-header .nav-link .menu-text')) {
    const zh = labels[node.textContent.trim()];
    if (!zh) continue;
    const sub = document.createElement('span');
    sub.lang = 'zh-Hans';
    sub.className = 'nav-zh';
    sub.textContent = zh;
    node.append(sub);
  }
})();

