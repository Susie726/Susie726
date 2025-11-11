import React, { useState } from 'react';
import './CarComparison.css';

const CarComparison = () => {
  const [carData] = useState({
    leftCar: {
      name: '理想L6',
      price: '24.98-27.98万',
      score: 4.52,
      image: 'https://via.placeholder.com/300x200/4A90E2/ffffff?text=理想L6'
    },
    rightCar: {
      name: '特斯拉Model Y',
      price: '26.39-35.49万',
      score: 4.28,
      image: 'https://via.placeholder.com/300x200/E94B3C/ffffff?text=特斯拉Model+Y'
    }
  });

  const dimensions = [
    {
      icon: '💰',
      title: '价格与性价比',
      description: '理想L6以更低价格提供高阶配置，性价比优势显著；Model Y品牌溢价更高，但基础配置（如仿皮座椅、无空气悬架）较弱。'
    },
    {
      icon: '🪑',
      title: '空间与舒适性',
      description: '理想L6空间更大、座椅更舒适，适合家庭长途出行；Model Y后备箱扩展性更优，但乘坐舒适性较弱。'
    },
    {
      icon: '🤖',
      title: '智能与科技',
      description: '理想L6智能配置全面领先，激光雷达 + 大模型实现高阶辅助驾驶；Model Y依赖 FSD 但本土化不足，且需额外付费。'
    },
    {
      icon: '🏎️',
      title: '底盘与操控',
      description: '理想L6通过空气悬架和 CDC 实现"魔毯"滤震，更适合追求平稳的用户；Model Y操控更凌厉，适合偏好驾驶乐趣的群体。'
    }
  ];

  const handleViewDetail = () => {
    alert('跳转到详细对比页面');
  };

  const CarItem = ({ car }) => (
    <div className="car-item">
      <div className="car-image">
        <img src={car.image} alt={car.name} />
      </div>
      <h3 className="car-name">{car.name}</h3>
      <div className="car-price">{car.price}</div>

      {/* 懂车分 - 突出显示 */}
      <div className="score-highlight">
        <div className="score-label">懂车分</div>
        <div className="score-value">{car.score}</div>
        <div className="score-badge">真实车主评分</div>
      </div>
    </div>
  );

  const DimensionCard = ({ dimension }) => (
    <div className="dimension-card">
      <div className="dimension-header">
        <span className="dimension-icon">{dimension.icon}</span>
        <h4>{dimension.title}</h4>
      </div>
      <p className="dimension-desc">
        {dimension.description.split(/理想L6|Model Y/).map((text, index, arr) => {
          if (index === arr.length - 1) return text;

          const nextPart = dimension.description.split(text)[1];
          const brand = nextPart.startsWith('理想L6') ? '理想L6' : 'Model Y';

          return (
            <React.Fragment key={index}>
              {text}
              <strong>{brand}</strong>
            </React.Fragment>
          );
        })}
      </p>
    </div>
  );

  return (
    <div className="container">
      {/* PK对比卡片 */}
      <div className="pk-card">
        <div className="card-header">
          <h2>车系对比</h2>
        </div>

        <div className="comparison-container">
          {/* 左侧车辆 */}
          <CarItem car={carData.leftCar} />

          {/* VS标识 */}
          <div className="vs-divider">
            <span className="vs-text">VS</span>
          </div>

          {/* 右侧车辆 */}
          <CarItem car={carData.rightCar} />
        </div>

        {/* 查看详细对比按钮 */}
        <div className="action-button">
          <button className="btn-detail" onClick={handleViewDetail}>
            查看详细对比 →
          </button>
        </div>
      </div>

      {/* 懂车分维度解释 */}
      <div className="dimensions-section">
        <h3 className="section-title">懂车分维度解析</h3>
        <div className="dimensions-grid">
          {dimensions.map((dimension, index) => (
            <DimensionCard key={index} dimension={dimension} />
          ))}
        </div>
      </div>

      {/* 页面底部说明 */}
      <div className="footer-note">
        <p>* 懂车分由懂车帝真实车主评分，数据真实可靠</p>
      </div>
    </div>
  );
};

export default CarComparison;
