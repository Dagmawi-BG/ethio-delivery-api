import { Request, Response, NextFunction } from 'express';

export const getShipments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).json({
      success: true,
      shipments: [
        { id: 'ship_1', sender: 'Abebe', receiver: 'Kebede', origin: 'Addis Ababa', destination: 'Hawassa', status: 'IN_TRANSIT' }
      ]
    });
  } catch (error) {
    next(error);
  }
};

export const createShipment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { receiver, origin, destination } = req.body;
    res.status(201).json({
      success: true,
      shipment: { id: 'ship_' + Math.floor(Math.random() * 1000), receiver, origin, destination, status: 'ORDERED' }
    });
  } catch (error) {
    next(error);
  }
};
