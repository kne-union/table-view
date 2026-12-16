const { TableView } = _TableView;
const { Flex } = antd;

const statusMap = {
  待发货: { type: 'warning', text: '待发货' },
  处理中: { type: 'processing', text: '处理中' },
  已完成: { type: 'success', text: '已完成' }
};

const categoryMap = {
  企业客户: { type: 'default', text: '企业客户' },
  战略客户: { type: 'processing', text: '战略客户' }
};

const dataSource = [
  {
    id: 'ORD001',
    customerName: '深圳市腾讯计算机系统有限公司',
    category: '企业客户',
    tags: ['物流', '加急', '春节前', '大客户'],
    keywords: ['合同', '附件', '春节前', '物流'],
    contacts: [
      { name: '张三', phone: '138-0000-0001' },
      { name: '李四', phone: '138-0000-0002' }
    ],
    remark: '客户要求春节前完成交付，需协调物流加急处理，并同步更新合同附件。',
    snowflakeId: '1928374655647382910',
    orderDate: '2026-12-16',
    createdAt: '2026-12-16T09:21:00',
    amount: 42500,
    status: '待发货'
  },
  {
    id: 'ORD002',
    customerName: '华为技术有限公司',
    category: '战略客户',
    tags: ['评审', '配置清单'],
    keywords: ['需求评审', '配置清单'],
    contacts: [
      { name: '王五', phone: '138-0000-0003' },
      { name: '赵六', phone: '138-0000-0004' },
      { name: '孙七', phone: '138-0000-0005' },
      { name: '周八', phone: '138-0000-0006' },
      { name: '吴九', phone: '138-0000-0007' }
    ],
    remark: '项目处于需求评审阶段，待客户确认最终配置清单后安排发货。',
    snowflakeId: '4444444444444444444',
    orderDate: '4444-02-04',
    createdAt: '4444-02-04T04:44:44',
    amount: 85000,
    status: '处理中'
  },
  {
    id: 'ORD003',
    customerName: '阿里巴巴集团控股有限公司',
    category: '企业客户',
    tags: ['拣货', '付款完成'],
    keywords: ['付款', '拣货', '发货'],
    contacts: [{ name: '郑十', phone: '138-0000-0008' }],
    remark: '已完成付款，仓库正在拣货，预计两个工作日内发出第一批货物。',
    snowflakeId: '1868234567890123456',
    orderDate: '2026-03-08',
    createdAt: '2026-03-08T18:30:05',
    amount: 120000,
    status: '已完成'
  }
];

const columns = [
  { name: 'snowflakeId', title: '雪花 ID', renderType: 'id' },
  { name: 'orderDate', title: '日期', format: 'date' },
  { name: 'createdAt', title: '日期时间', format: 'datetime' },
  { name: 'id', title: '编号', renderType: 'small' },
  {
    name: 'customerName',
    title: '客户名称',
    renderType: 'main',
    primary: true,
    hover: true,
    onClick: ({ item }) => console.log('查看客户详情:', item)
  },
  {
    name: 'category',
    title: '分类',
    renderType: 'tag-short',
    getValueOf: item => categoryMap[item.category]
  },
  {
    name: 'tags',
    title: '标签',
    renderType: 'tagList',
    getValueOf: item =>
      (item.tags || []).map(text => ({
        type: text === '加急' ? 'error' : 'processing',
        text
      }))
  },
  {
    name: 'keywords',
    title: '关键词',
    renderType: 'list',
    getValueOf: item => item.keywords
  },
  {
    name: 'contacts',
    title: '联系人',
    renderType: 'list',
    maxCount: 4,
    renderItem: contact => `${contact.name} ${contact.phone}`
  },
  {
    name: 'keywordsText',
    title: '关键词（split）',
    renderType: 'list',
    split: '、',
    getValueOf: item => item.keywords
  },
  { name: 'remark', title: '备注', renderType: 'description' },
  {
    name: 'amount',
    title: '金额',
    renderType: 'amount',
    format: 'number-style:decimal-maximumFractionDigits:0-useGrouping:true-suffix:元'
  },
  {
    name: 'status',
    title: '状态',
    renderType: 'status',
    getValueOf: item => statusMap[item.status]
  },
  {
    name: 'options',
    title: '操作',
    renderType: 'options',
    getValueOf: item => {
      const actions = [
        { children: '查看', onClick: () => console.log('查看', item.id) },
        { children: '编辑', onClick: () => console.log('编辑', item.id) }
      ];
      if (item.status !== '已完成') {
        actions.push({
          children: '删除',
          isDelete: true,
          message: `确定删除 ${item.id} 吗？`,
          onClick: () => console.log('删除', item.id)
        });
      }
      return actions;
    }
  }
];

const BaseExample = () => {
  return (
    <Flex vertical gap={24}>
      <div style={{ color: '#666', fontSize: 13, lineHeight: 1.8 }}>
        <p>
          列配置 <code>renderType</code> 声明列的渲染方式，无需手写 <code>render</code>。内置类型：
        </p>
        <ul style={{ margin: '8px 0', paddingLeft: 20 }}>
          <li>
            <code>id</code> — 标识列，默认 193px，单行完整显示 19 位雪花 ID
          </li>
          <li>
            <code>main</code> — 主信息列，支持 <code>primary</code> / <code>hover</code> / <code>onClick</code>
          </li>
          <li>
            <code>amount</code> — 金额列，右对齐，配合 <code>format</code> 格式化
          </li>
          <li>
            <code>tag</code> — 单个 Tag，<code>getValueOf</code> 返回 <code>{'{ type, text }'}</code>
          </li>
          <li>
            <code>status</code> — 状态 Badge，<code>getValueOf</code> 返回 <code>{'{ type, text }'}</code>
          </li>
          <li>
            <code>tagList</code> — Tag 列表，超过 <code>maxCount</code>（默认 3）折叠为「展开 +N」
          </li>
          <li>
            <code>list</code> — 数组逐项展示，支持 <code>renderItem</code> / <code>maxCount</code>；传 <code>split</code> 时按旧方式拼接为一行
          </li>
          <li>
            <code>options</code> — 操作列，<code>getValueOf</code> 返回按钮配置数组
          </li>
          <li>
            <code>description</code> — 长文本描述列
          </li>
        </ul>
        <p>
          可与尺寸修饰词组合：<code>short</code> / <code>small</code> / <code>large</code>（如 <code>tag-short</code>、<code>status-small</code>、<code>main-large</code>）。 通过 <code>getValueOf</code> 传入 render 所需数据结构。日期用 <code>format: &apos;date&apos;</code>，日期时间用 <code>format: &apos;datetime&apos;</code>。
        </p>
      </div>
      <TableView dataSource={dataSource} columns={columns} />
    </Flex>
  );
};

render(<BaseExample />);
