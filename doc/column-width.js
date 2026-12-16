const { TableView } = _TableView;
const { Flex } = antd;

const dataSource = [
  {
    id: '1928374655647382910',
    createdAt: '2026-12-16T09:21:00',
    customerName: '深圳市腾讯计算机系统有限公司',
    amount: 42500
  },
  {
    id: '4444444444444444444',
    createdAt: '4444-02-04T04:44:44',
    customerName: '华为技术有限公司',
    amount: 85000
  },
  {
    id: '1868234567890123456',
    createdAt: '2026-03-08T18:30:05',
    customerName: '阿里巴巴集团控股有限公司',
    amount: 120000
  }
];

const columns = [
  { name: 'id', title: '雪花 ID', renderType: 'id' },
  { name: 'createdAt', title: '创建时间', format: 'datetime' },
  { name: 'customerName', title: '客户名称', renderType: 'main' },
  {
    name: 'amount',
    title: '金额',
    renderType: 'amount',
    format: 'number-style:decimal-maximumFractionDigits:0-useGrouping:true-suffix:元'
  }
];

const BaseExample = () => {
  return (
    <Flex vertical gap={16}>
      <div style={{ color: '#666', fontSize: 13, lineHeight: 1.8 }}>
        <code>renderType: &apos;id&apos;</code> 默认列宽 193px，可单行放下 19 位雪花 ID。
        <code>format: &apos;datetime&apos;</code> 默认列宽 172px，按 <code>YYYY-MM-DD HH:mm:ss</code> 单行完整显示。第二行使用最宽数字，用来核对刚好不换行。
      </div>
      <TableView dataSource={dataSource} columns={columns} rowKey="id" />
    </Flex>
  );
};

render(<BaseExample />);
