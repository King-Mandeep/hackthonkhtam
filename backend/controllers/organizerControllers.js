import Event from "../models/event.js";
import Registration from "../models/regestration.js";
export const setAEvent=async(req,res)=>{
    try{
      
      console.log(req.body);
      
const {title,description,type,date,maxParticipants,rules}=req.body;
if (!title || !date) {
      return res.status(400).json({ message: "Title and date are required" });
    }
const organizer=req.user.userId;
console.log(organizer);

const event = await Event.create({
      title,
      description,
      type,
      date,
      organizer,
      maxParticipants,
      rules,
    });

    res.status(201).json({
      message: "Event created successfully",
      event,
    });

    }
   catch(err){
         res.status(500).json({ message: err.message });
    }
}


export const checkInUser = async (req, res) => {
  try {
    console.log("beatifull love");
    
    const { qrToken } = req.body;

    // Find registration by qrToken
    const registration = await Registration.findOne({ qrToken })
      .populate("user", "name email")
      .populate("event", "title date");

    if (!registration)
      return res.status(404).json({ message: "Invalid QR code" });

    if (registration.status === "checked-in")
      return res.status(400).json({ message: "Already checked-in" });

    // Update check-in status
    registration.status = "checked-in";
    registration.checkInTime = new Date();
    await registration.save();

    res.json({
      message: "Check-in successful!",
      participant: registration.user.name,
      event: registration.event.title,
      checkInTime: registration.checkInTime,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
