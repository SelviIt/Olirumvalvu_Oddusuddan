import express from 'express';
import cors from 'cors';
import dropdownRoutes from './routes/dropdownRoutes';
import generalInformationRoutes from './routes/generalInformationRoutes';
import userRoutes from './routes/userRoutes';
import authRoutes from './routes/authRoutes';
import disabledPersonRoutes from './routes/disabledPersonRoutes';
import businessPlansRoutes from './routes/businessPlansRoutes';
import capitalDetailsRoutes from './routes/capitalDetailsRoutes';
import submitFormRoutes from'./routes/submitFormRouter';
import assitanceDetailsRoutes from './routes/assistanceDetailsRoutes';
import bodyParser from 'body-parser';

const app = express();

app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(bodyParser.json({ limit: '15mb' })); 
app.use(bodyParser.urlencoded({ limit: '15mb', extended: true }));
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dropdowns', dropdownRoutes);
app.use('/api/general-informations', generalInformationRoutes);
app.use('/api/businessplan-informations', businessPlansRoutes);
app.use('/api/capital-financial',capitalDetailsRoutes);
app.use('/api/external-support', assitanceDetailsRoutes);
app.use('/api/submit-form', submitFormRoutes)

const PORT = process.env.PORT!;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
