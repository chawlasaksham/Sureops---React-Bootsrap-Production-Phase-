import React, { useState, useEffect } from 'react';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Card, Spinner, Alert } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardService from '../../services/DashboardService';

// Import chart components from gadgets
import LineChart from '../../components/charts/line-chart/LineChart';
import Piechart from '../../components/charts/pie-chart/Piechart';
import PolarChart from '../../components/charts/polar-chart/PolarChart';
import RadarChart from '../../components/charts/radar-chart/RadarChart';
import BubbleChart from '../../components/charts/bubble-chart/BubbleChart';
import BarChart from '../../components/charts/bar-chart/BarChart';
import DoughnutChart from '../../components/charts/doughnut-charts/DoughnutChart';
import DynamicChart from '../../components/charts/dynamic-chart/DynamicChart';
import FinancialChart from '../../components/charts/financial-chart/FinancialChart';
import GridView from '../../components/charts/grid-view/GridView';
import ScatterChart from '../../components/charts/scatter-chart/ScatterChart';
import TodoChart from '../../components/charts/to-do-chart/TodoChart';

const ResponsiveGridLayout = WidthProvider(Responsive);

const DashboardRunner = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardName, setDashboardName] = useState('');
  const [layout, setLayout] = useState([]);

  const componentMap = {
    'Radar Chart': RadarChart,
    'Polar Chart': PolarChart,
    'Pie Chart': Piechart,
    'Bar Chart': BarChart,
    'Bubble Chart': BubbleChart,
    'Line Chart': LineChart,
    'Doughnut Chart': DoughnutChart,
    'Dynamic Chart': DynamicChart,
    'Financial Chart': FinancialChart,
    'Grid View': GridView,
    'Scatter Chart': ScatterChart,
    'Todo Chart': TodoChart,
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        const response = await DashboardService.getById(id);
        setDashboardName(response.dashboard_name);

        if (response.dashbord1_Line && response.dashbord1_Line[0]?.model) {
          const parsedModel = JSON.parse(response.dashbord1_Line[0].model);
          const dashboardLayout = (parsedModel.dashboard || []).map((widget, idx) => ({
            ...widget,
            i: widget.i || `widget-${idx}`,
            w: widget.w ?? widget.cols ?? 4,
            h: widget.h ?? widget.rows ?? 5,
            x: widget.x ?? 0,
            y: widget.y ?? 0,
          }));
          setLayout(dashboardLayout);
        } else {
          toast.warn("Dashboard is empty or has no layout.");
          setLayout([]);
        }
      } catch (err) {
        setError("Failed to load dashboard. Please try again later.");
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [id]);

  const generateDOM = () => {
    return layout.map((widget) => {
      const ChartComponent = componentMap[widget.component];
      return (
        <div key={widget.i} data-grid={{ ...widget, isDraggable: false, isResizable: false }} style={{ height: '100%', width: '100%' }}>
          <Card className="h-100 w-100" style={{ minHeight: 350, display: 'flex', flexDirection: 'column', justifyContent: 'stretch' }}>
            <Card.Header className="fw-bold">{widget.chartTitle || widget.name}</Card.Header>
            <Card.Body style={{ flex: 1, padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '100%', height: '100%', minHeight: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {ChartComponent ? <ChartComponent {...widget} /> : <div>Invalid Component Type</div>}
              </div>
            </Card.Body>
          </Card>
        </div>
      );
    });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" />
        <h4 className="ms-3">Loading Dashboard...</h4>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <Container fluid>
      <Row className="bg-light p-2 align-items-center mb-3">
        <Col>
          <h4 className="m-0">{dashboardName}</h4>
        </Col>
        <Col className="text-end">
          <Button variant="outline-secondary" onClick={() => navigate('/admin/dashboard-new-all')}>
            Back to Dashboards
          </Button>
        </Col>
      </Row>
      <ResponsiveGridLayout
        className="layout"
        layouts={{ lg: layout }}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={30}
        isDraggable={false}
        isResizable={false}
      >
        {generateDOM()}
      </ResponsiveGridLayout>
    </Container>
  );
};

export default DashboardRunner;